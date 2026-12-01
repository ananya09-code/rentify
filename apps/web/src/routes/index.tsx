import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <section className="flex flex-col items-start gap-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Rentify
        </h1>
        <p className="max-w-xl text-slate-400">
          File-based routing with TanStack Router and Tailwind CSS, bundled by
          Vite. Add a file under{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm">
            src/routes
          </code>{" "}
          to create a new page.
        </p>
      </div>

      <button
        type="button"
        className="rounded-lg bg-sky-500 px-4 py-2 font-medium text-slate-950 transition-colors hover:bg-sky-400"
      >
        Login
      </button>
      <button
        type="button"
        className="rounded-lg bg-sky-500 px-4 py-2 font-medium text-slate-950 transition-colors hover:bg-sky-400"
      >
        Signup
      </button>
    </section>
  );
}
