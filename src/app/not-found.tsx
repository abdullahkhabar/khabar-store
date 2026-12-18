
import Link from "next/link";
import {
  ArrowLeft,
  Home,
  Search,
  Gamepad2,
  Compass,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[75vh] items-center justify-center overflow-hidden px-5 py-20">
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-600/10 blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-2xl text-center">
        {/* ICON */}
        <div className="mx-auto mb-8 grid h-20 w-20 place-items-center rounded-3xl border border-blue-400/20 bg-blue-500/10 shadow-2xl shadow-blue-950/30">
          <Gamepad2 size={38} className="text-blue-400" />
        </div>

        {/* 404 */}
        <div className="relative">
          <p className="select-none bg-gradient-to-b from-blue-300 via-blue-500 to-violet-600 bg-clip-text text-[120px] font-black leading-none tracking-tighter text-transparent sm:text-[170px]">
            404
          </p>

          <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
        </div>

        {/* MESSAGE */}
        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
            Lost in the store?
          </p>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Oops! Page not found.
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            Looks like this page has gone missing. It may have been
            moved, removed, or the link might be incorrect.
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="group flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1 hover:brightness-110"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            href="/games"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-slate-200 transition hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/10"
          >
            <Compass size={17} />
            Explore Games
          </Link>
        </div>

        {/* SEARCH LINK */}
        <div className="mt-10 border-t border-white/10 pt-7">
          <p className="text-sm text-slate-500">
            Looking for something specific?
          </p>

          <Link
            href="/search"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
          >
            <Search size={16} />
            Search Khabar Store
            <ArrowLeft size={14} className="rotate-180" />
          </Link>
        </div>

        {/* BRAND */}
        <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-600">
          KHABAR STORE · DISCOVER · PLAY · ENJOY
        </p>
      </div>
    </main>
  );
}
