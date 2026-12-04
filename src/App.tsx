import Home from './pages/Home'

// Single-page site — no router. This keeps the build deployable anywhere:
// domain root, GitHub Pages subpath, or local preview, with no basename config.
export default function App() {
  return <Home />
}
