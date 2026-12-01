import { Link, Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-slate-950 text-slate-100">
      <header className="border-b border-white/10">
        <nav className="mx-auto flex w-full max-w-5xl items-center gap-6 px-6 py-4">
          <Link
            to="/"
            className="font-semibold tracking-tight text-white [&.active]:text-sky-400"
          >
            Rentify
          </Link>
          <Link
            to="/about"
            className="text-sm text-slate-400 transition-colors hover:text-white [&.active]:text-sky-400"
          >
            About
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        <Outlet />
      </main>
    </div>
  )
}
