import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <section className="max-w-xl space-y-4">
      <h1 className="text-4xl font-semibold tracking-tight">About</h1>
      <p className="text-slate-400">
        This page lives in <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm">src/routes/about.tsx</code>.
        Routes are generated automatically and code-split for a fast first load.
      </p>
    </section>
  )
}
