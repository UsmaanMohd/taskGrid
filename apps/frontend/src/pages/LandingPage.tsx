import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  BrandMark,
  CalendarIcon,
  CheckCircleIcon,
  KanbanIcon,
  SparklesIcon,
} from '../components/Icons';

const features = [
  {
    icon: KanbanIcon,
    title: 'Instant Drag & Drop',
    description:
      'Move cards between columns and reorder lists smoothly with optimistic UI updates backed by PostgreSQL.',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    icon: SparklesIcon,
    title: 'Live AI Board Briefs',
    description:
      'Summarize task completion, overdue deadlines, and active blockers using real board data.',
    accent: 'from-teal-500 to-cyan-600',
  },
  {
    icon: CalendarIcon,
    title: 'Labels & Due Dates',
    description:
      'Keep priorities, tags, and delivery dates visible so critical work stays on schedule.',
    accent: 'from-amber-500 to-orange-500',
  },
];

export function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      {/* Ambient Background Gradients */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.2),transparent_55%)]" />
      <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-teal-600/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 size-[420px] rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-zinc-950/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 text-white">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-600/25">
              <BrandMark className="size-4.5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">TaskGrid</span>
          </Link>

          <nav className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <span>Get started</span>
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <SparklesIcon className="size-3.5 text-emerald-400" />
            <span>Kanban boards with practical AI status insights</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
            Plan sprints with{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              calm precision
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Track tasks across lists, reorder priorities with drag-and-drop, and generate
            concise board summaries whenever you need a status check.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
            >
              <span>Start free workspace</span>
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition-all hover:bg-white/10 active:scale-[0.98]"
            >
              <span>Open existing boards</span>
            </Link>
          </div>
        </div>

        {/* Product Preview Mockup */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-6 animate-fade-up">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-rose-500/80" />
              <span className="size-3 rounded-full bg-amber-500/80" />
              <span className="size-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs font-medium text-zinc-400">
                Release Board — Sprint Overview
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
              <SparklesIcon className="size-3" />
              Brief Ready
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                col: 'Backlog',
                dot: 'bg-zinc-400',
                cards: [
                  { title: 'Review API rate limits', tag: 'Backend', priority: 'HIGH', tone: 'bg-rose-500/20 text-rose-300' },
                  { title: 'Update README setup steps', tag: 'Docs', priority: 'LOW', tone: 'bg-emerald-500/20 text-emerald-300' },
                ],
              },
              {
                col: 'Active',
                dot: 'bg-amber-400',
                cards: [
                  { title: 'Verify card drag ordering', tag: 'UI', priority: 'HIGH', tone: 'bg-rose-500/20 text-rose-300' },
                  { title: 'Check mobile filters', tag: 'QA', priority: 'MEDIUM', tone: 'bg-amber-500/20 text-amber-300' },
                ],
              },
              {
                col: 'Completed',
                dot: 'bg-emerald-400',
                cards: [
                  { title: 'Configure session refresh', tag: 'Auth', priority: 'MEDIUM', tone: 'bg-emerald-500/20 text-emerald-300' },
                ],
              },
            ].map((column) => (
              <div key={column.col} className="rounded-xl border border-white/10 bg-zinc-950/65 p-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`size-2 rounded-full ${column.dot}`} />
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                      {column.col}
                    </span>
                  </div>
                  <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[11px] font-semibold text-zinc-400">
                    {column.cards.length}
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {column.cards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-lg border border-white/10 bg-zinc-900/90 p-3 transition-transform hover:-translate-y-0.5"
                    >
                      <p className="text-sm font-medium text-zinc-100">{card.title}</p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${card.tone}`}>
                          {card.priority}
                        </span>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          {card.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <section className="mt-20 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-white/[0.05]"
              >
                <div
                  className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br ${feature.accent} text-white shadow-lg`}
                >
                  <Icon className="size-5" />
                </div>
                <h2 className="mt-5 font-display text-lg font-bold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feature.description}</p>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="size-4 text-emerald-500" />
            <span>TaskGrid — Structured team boards</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-zinc-300">Sign in</Link>
            <Link to="/register" className="hover:text-zinc-300">Create account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}