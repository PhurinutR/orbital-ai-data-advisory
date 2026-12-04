import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ACCENT_HEX = '#6ee7ff'

const VERT = /* glsl */ `
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`

/**
 * Bayer ordered-dither post pass.
 * The lit scene is rendered to a target, then quantized through an 8x8
 * Bayer matrix — the halftone grain IS the shading, like print.
 * Cyan electron pixels are detected (b >> r) and re-tinted after dithering.
 */
const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D tDiffuse;
  uniform vec2 uRes;
  uniform vec3 uAccent;

  float bayer2(vec2 a) {
    a = floor(a);
    return fract(a.x / 2.0 + a.y * a.y * 0.75);
  }
  float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
  float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    vec3 c = texture2D(tDiffuse, uv).rgb;

    float cell = 2.0; // dither grain, px
    float d = bayer8(floor(gl_FragCoord.xy / cell));

    float lum = dot(c, vec3(0.299, 0.587, 0.114));
    float levels = 6.0;
    float q = floor(lum * levels + d) / levels;

    // gentle vignette so edges fall off like the reference
    float vig = smoothstep(1.25, 0.35, length(uv - vec2(0.5, 0.46)) * 1.35);
    q *= mix(0.25, 1.0, vig);

    // accent pass: cyan survives the dither
    float mask = smoothstep(0.10, 0.30, c.b - c.r);
    vec3 gray = vec3(q);
    vec3 acc = uAccent * clamp(q * 1.5 + 0.08, 0.0, 1.0);

    gl_FragColor = vec4(mix(gray, acc, mask), 1.0);
  }
`

export default function OrbitalCanvas({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' })
    } catch {
      return // WebGL unavailable — the CSS poster underneath stays visible
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x050505, 1)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.pointerEvents = 'none'
    host.appendChild(renderer.domElement)

    // ---- scene -----------------------------------------------------------
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.set(0, 0.55, 4.8)
    camera.lookAt(0, 0, 0)

    const key = new THREE.DirectionalLight(0xffffff, 1.4)
    key.position.set(3, 4, 5)
    scene.add(key)
    scene.add(new THREE.AmbientLight(0xffffff, 0.18))

    const atom = new THREE.Group()
    scene.add(atom)

    // nucleus — a packed cluster of protons (white) and neutrons (gray),
    // positioned on icosahedron vertices + one at the center
    const nucleus = new THREE.Group()
    const protonMat = new THREE.MeshStandardMaterial({ color: 0xdcdcdc, roughness: 0.8, metalness: 0.1, flatShading: true })
    const neutronMat = new THREE.MeshStandardMaterial({ color: 0x8f8f8f, roughness: 0.85, metalness: 0.1, flatShading: true })
    const nucleonGeo = new THREE.IcosahedronGeometry(0.185, 1)
    const shell = new THREE.IcosahedronGeometry(0.36, 0) // 12 packing positions
    const shellPos = shell.getAttribute('position')
    const offsets: THREE.Vector3[] = [new THREE.Vector3(0, 0, 0)]
    for (let i = 0; i < shellPos.count; i++) {
      offsets.push(new THREE.Vector3().fromBufferAttribute(shellPos, i))
    }
    offsets.forEach((o, i) => {
      const nucleon = new THREE.Mesh(nucleonGeo, i % 2 === 0 ? protonMat : neutronMat)
      nucleon.position.copy(o)
      nucleon.rotation.set(i * 0.7, i * 1.3, i * 0.4)
      nucleus.add(nucleon)
    })
    shell.dispose()
    atom.add(nucleus)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x7d7d7d })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.006, 8, 180), ringMat)
    ring.rotation.x = Math.PI / 2.35
    atom.add(ring)
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.004, 8, 200), new THREE.MeshBasicMaterial({ color: 0x454545 }))
    ring2.rotation.set(Math.PI / 1.65, 0.45, 0.85)
    atom.add(ring2)

    // the Pauli pair — one orbital, two electrons, opposite spins
    const eUp = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.09, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.85 })
    )
    const eDown = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.09, 1),
      new THREE.MeshStandardMaterial({ color: ACCENT_HEX, emissive: ACCENT_HEX, emissiveIntensity: 0.9 })
    )
    atom.add(eUp, eDown)
    const ringEuler = ring.rotation.clone()
    const R = 1.55
    const placeElectrons = (t: number) => {
      const up = new THREE.Vector3(Math.cos(t) * R, 0, Math.sin(t) * R).applyEuler(ringEuler)
      const dn = new THREE.Vector3(Math.cos(t + Math.PI) * R, 0, Math.sin(t + Math.PI) * R).applyEuler(ringEuler)
      eUp.position.copy(up)
      eDown.position.copy(dn)
    }
    placeElectrons(0.8)

    // distant dust
    const N = 450
    const pos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const r = 5 + Math.random() * 8
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.55
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 4
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x5c5c5c, size: 0.022 }))
    scene.add(stars)

    // ---- dither post pass -------------------------------------------------
    let rt = new THREE.WebGLRenderTarget(2, 2, { samples: 0 })
    const postScene = new THREE.Scene()
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const postMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        tDiffuse: { value: rt.texture },
        uRes: { value: new THREE.Vector2(2, 2) },
        uAccent: { value: new THREE.Color(ACCENT_HEX) },
      },
      depthTest: false,
      depthWrite: false,
    })
    postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat))

    const setSize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const bw = Math.floor(w * dpr)
      const bh = Math.floor(h * dpr)
      rt.setSize(bw, bh)
      postMat.uniforms.uRes.value.set(bw, bh)
    }
    setSize()
    const ro = new ResizeObserver(setSize)
    ro.observe(host)

    // ---- motion ------------------------------------------------------------
    let mouseX = 0
    let mouseY = 0
    const onPointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })

    let raf = 0
    let t = 0.8
    const clock = new THREE.Clock()
    const render = () => {
      renderer.setRenderTarget(rt)
      renderer.render(scene, camera)
      renderer.setRenderTarget(null)
      renderer.render(postScene, postCam)
    }
    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      t += dt * 0.45
      placeElectrons(t)
      nucleus.rotation.y += dt * 0.15
      atom.rotation.y += (mouseX * 0.22 - atom.rotation.y) * 0.04
      atom.rotation.x += (-mouseY * 0.12 + 0.08 - atom.rotation.x) * 0.04
      stars.rotation.y += dt * 0.006
      render()
      raf = requestAnimationFrame(tick)
    }

    if (reduced) {
      atom.rotation.x = 0.08
      render()
    } else {
      clock.start()
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      rt.dispose()
      starGeo.dispose()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          const m = o.material
          if (Array.isArray(m)) m.forEach((x) => x.dispose())
          else m.dispose()
        }
      })
      postMat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div ref={hostRef} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Poster fallback: visible before first GPU frame and if WebGL fails */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center bg-[#050505]">
        <svg width="340" height="340" viewBox="0 0 340 340" fill="none" opacity="0.5" overflow="hidden">
          <circle cx="170" cy="170" r="52" stroke="#5a5a5a" strokeWidth="1.5" strokeDasharray="3 5" />
          <ellipse cx="170" cy="170" rx="150" ry="62" stroke="#3d3d3d" strokeWidth="1" transform="rotate(-24 170 170)" />
          <ellipse cx="170" cy="170" rx="190" ry="78" stroke="#2b2b2b" strokeWidth="1" transform="rotate(28 170 170)" />
          <circle cx="170" cy="170" r="8" fill="#d8d8d8" />
          <circle cx="285" cy="105" r="7" fill="#f5f5f5" />
          <circle cx="55" cy="235" r="7" fill="#6ee7ff" />
        </svg>
      </div>
    </div>
  )
}
