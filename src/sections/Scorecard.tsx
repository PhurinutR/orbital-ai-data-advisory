import { useMemo, useState } from 'react'
import Reveal from '@/components/Reveal'

type Option = { label: string; score: number }
type Question = { q: string; options: [Option, Option, Option] }

const QUESTIONS: Question[] = [
  {
    q: 'Does your company have a written AI or data strategy?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Informal ideas only', score: 1 },
      { label: 'Yes — written and approved', score: 2 },
    ],
  },
  {
    q: 'How would you describe your company\u2019s data?',
    options: [
      { label: 'Scattered — paper, spreadsheets, inboxes', score: 0 },
      { label: 'In systems, but siloed', score: 1 },
      { label: 'Centralized and accessible', score: 2 },
    ],
  },
  {
    q: 'Who owns AI/data decisions today?',
    options: [
      { label: 'Nobody', score: 0 },
      { label: 'Someone, as a side job', score: 1 },
      { label: 'A dedicated owner', score: 2 },
    ],
  },
  {
    q: 'Have you run an AI pilot before?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Yes — it stalled', score: 1 },
      { label: 'Yes — it reached production', score: 2 },
    ],
  },
  {
    q: 'How do employees feel about AI?',
    options: [
      { label: 'Skeptical or unaware', score: 0 },
      { label: 'Curious but untrained', score: 1 },
      { label: 'Actively experimenting', score: 2 },
    ],
  },
  {
    q: 'Do you know which three processes cost you the most manual hours?',
    options: [
      { label: 'No', score: 0 },
      { label: 'A rough idea', score: 1 },
      { label: 'Yes — measured', score: 2 },
    ],
  },
  {
    q: 'What\u2019s your experience with AI vendors so far?',
    options: [
      { label: 'None yet', score: 0 },
      { label: 'Pitched, unsure how to judge', score: 1 },
      { label: 'Evaluated systematically', score: 2 },
    ],
  },
  {
    q: 'Is there budget for AI/data initiatives this year?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Maybe, if the case is strong', score: 1 },
      { label: 'Yes — allocated', score: 2 },
    ],
  },
  {
    q: 'How clear are the rules around your data (privacy, regulation)?',
    options: [
      { label: 'Unclear what\u2019s allowed', score: 0 },
      { label: 'Some constraints known', score: 1 },
      { label: 'Clear policies in place', score: 2 },
    ],
  },
  {
    q: 'How would leadership react to a well-argued AI proposal?',
    options: [
      { label: 'Cold', score: 0 },
      { label: 'Interested but cautious', score: 1 },
      { label: 'Actively asking for one', score: 2 },
    ],
  },
]

type Band = { name: string; range: string; headline: string; advice: string[] }

const BANDS: { max: number; band: Band }[] = [
  {
    max: 7,
    band: {
      name: 'PRE-ORBIT',
      range: '0–7 / 20',
      headline: 'Foundations first — and that\u2019s fine.',
      advice: [
        'Don\u2019t buy any AI tools yet. Your cheapest wins are data cleanup and process mapping.',
        'Identify the 3 manual processes that cost the most hours — that list becomes your future AI roadmap.',
        'A short Readiness Assessment pays for itself here: it tells you exactly what to fix first, in what order.',
      ],
    },
  },
  {
    max: 13,
    band: {
      name: 'SUB-ORBITAL',
      range: '8–13 / 20',
      headline: 'Ready for a targeted pilot — not a platform.',
      advice: [
        'Pick ONE high-friction process and pilot there, with a written success metric agreed before anything starts.',
        'Be skeptical of platform pitches right now — you need a scoped proof of value, not an enterprise license.',
        'A Vendor Evaluation or Q&A Retainer is usually the highest-leverage spend at this stage.',
      ],
    },
  },
  {
    max: 20,
    band: {
      name: 'FULL ORBIT',
      range: '14–20 / 20',
      headline: 'You\u2019re ready to scale — carefully.',
      advice: [
        'Your risk has shifted from "will it work" to "are we scaling the right things in the right order".',
        'A prioritized 6–12 month Roadmap prevents the classic mistake: five disconnected pilots, no compounding.',
        'This is where independent advice saves the most money — the decisions are big and the vendors know you have budget.',
      ],
    },
  },
]

export default function Scorecard() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [done, setDone] = useState(false)

  const total = useMemo(() => answers.reduce((a, b) => a + b, 0), [answers])
  const band = BANDS.find((b) => total <= b.max)!.band

  const answer = (score: number) => {
    const next = [...answers, score]
    setAnswers(next)
    if (next.length >= QUESTIONS.length) setDone(true)
    else setStep(step + 1)
  }

  const reset = () => {
    setStep(0)
    setAnswers([])
    setDone(false)
  }

  const mailto = useMemo(() => {
    const body = [
      'Hi Orbital,',
      '',
      `I took the AI Readiness Scorecard and scored ${total}/20 (${band.name}).`,
      '',
      'About my company:',
      '- Industry: ',
      '- Size (employees): ',
      '- The question on my mind: ',
      '',
      'I\u2019d like to book the free 30-minute assessment.',
    ].join('\n')
    return `mailto:hello@orbitaldataadvisory.com?subject=${encodeURIComponent(
      `Scorecard result: ${total}/20 — free assessment request`
    )}&body=${encodeURIComponent(body)}`
  }, [total, band])

  const current = QUESTIONS[step]

  return (
    <section id="scorecard" className="border-t border-white/10" aria-labelledby="scorecard-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">Free tool</p>
          <h2 id="scorecard-heading" className="max-w-2xl font-display text-2xl leading-snug text-white md:text-4xl">
            Is your company ready for AI?
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] text-neutral-400">
            Ten questions, two minutes. The same first-pass diagnostic we use
            before any engagement — free, no email required to see your result.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="max-w-3xl border border-white/15 bg-[#0a0a0a]">
            {!done ? (
              <div className="p-6 md:p-10">
                <div className="mb-6 flex flex-col gap-3 text-[12px] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    QUESTION <span className="text-white">{String(step + 1).padStart(2, '0')}</span> / {QUESTIONS.length}
                  </span>
                  <div className="flex gap-1" aria-hidden="true">
                    {QUESTIONS.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1 w-4 ${i < answers.length ? 'bg-electron' : i === step ? 'bg-white/50' : 'bg-white/15'}`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-base leading-relaxed text-white md:text-lg">{current.q}</h3>

                <div className="mt-8 flex flex-col gap-3" role="group" aria-label="Answer options">
                  {current.options.map((o) => (
                    <button
                      key={o.label}
                      type="button"
                      onClick={() => answer(o.score)}
                      className="flex min-h-11 items-center justify-between gap-4 border border-white/20 px-4 py-3 text-left text-[14px] text-neutral-300 transition-colors duration-200 hover:border-electron hover:text-white focus-visible:border-electron"
                    >
                      <span>{o.label}</span>
                      <span aria-hidden="true" className="text-neutral-600">→</span>
                    </button>
                  ))}
                </div>

                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers(answers.slice(0, -1))
                      setStep(step - 1)
                    }}
                    className="mt-6 text-[12px] text-neutral-500 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                  >
                    ← back
                  </button>
                )}
              </div>
            ) : (
              <div className="p-6 md:p-10" aria-live="polite">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="font-display text-2xl text-electron md:text-3xl">{band.name}</span>
                  <span className="font-display text-lg text-white">{total} / 20</span>
                </div>
                <p className="mt-3 font-display text-sm text-white md:text-base">{band.headline}</p>

                <ul className="mt-6 flex flex-col gap-3">
                  {band.advice.map((a, i) => (
                    <li key={i} className="flex gap-3 text-[13.5px] leading-relaxed text-neutral-400">
                      <span className="mt-0.5 text-electron" aria-hidden="true">▸</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
                  <a
                    href={mailto}
                    className="inline-flex min-h-11 items-center justify-center gap-2 border border-electron px-5 py-3 font-display text-[13px] text-electron transition-colors duration-200 hover:bg-electron hover:text-black"
                  >
                    Email us this result → book the free call
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-11 items-center justify-center border border-white/20 px-5 py-3 text-[13px] text-neutral-400 transition-colors duration-200 hover:border-white/50 hover:text-white"
                  >
                    Retake
                  </button>
                </div>
                <p className="mt-4 text-[12px] text-neutral-600">
                  Opens your mail app — nothing is sent or stored until you hit send.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
