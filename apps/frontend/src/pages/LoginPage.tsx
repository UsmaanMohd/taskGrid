import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRightIcon,
  BrandMark,
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
  SparklesIcon,
} from '../components/Icons';
import { useAuth } from '../context/authContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) return setError('Email and password are required');
    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to log in');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Branded Showcase */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.28),transparent_55%)]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 rounded-full bg-teal-500/15 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-2.5 text-white">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-600/30">
            <BrandMark className="size-4.5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">TaskGrid</span>
        </Link>

        <div className="relative z-10 max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <SparklesIcon className="size-3.5" />
            <span>Structured sprint workspaces</span>
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight text-white">
            Pick up right where you left off.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Every board, list, and card stays synced with persistent drag-and-drop ordering and
            live AI board briefs.
          </p>
          <ul className="space-y-3 pt-2 text-sm text-zinc-300">
            {[
              'Smooth cross-list drag and drop',
              'Priority, label, and due-date tracking',
              'One-click AI bottleneck & progress summaries',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircleIcon className="size-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-zinc-500">
          TaskGrid · Secure session authentication
        </p>
      </aside>

      {/* Right Form */}
      <main className="relative flex flex-col justify-center bg-slate-50 px-4 py-12 sm:px-8">
        <div className="mx-auto w-full max-w-md animate-fade-up">
          <Link to="/" className="mb-8 inline-flex items-center gap-2.5 text-slate-900 lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20">
              <BrandMark className="size-4.5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">TaskGrid</span>
          </Link>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50">
            <h1 className="font-display text-2xl font-bold text-slate-900">Welcome back</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Sign in to access your boards and tasks.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Email address
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  placeholder="name@domain.com"
                  required
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Password
                <div className="relative mt-1.5">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    placeholder="••••••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:text-slate-600"
                  >
                    {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                  </button>
                </div>
              </label>

              <button
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loading ? 'Signing in…' : 'Sign in'}</span>
                {!loading && <ArrowRightIcon className="size-4" />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              New to TaskGrid?{' '}
              <Link className="font-semibold text-emerald-700 hover:text-emerald-800" to="/register">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}