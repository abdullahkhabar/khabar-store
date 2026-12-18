
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Gamepad2,
  Smartphone,
  ShieldCheck,
  Zap,
  Search,
  Sparkles,
  Download,
} from "lucide-react";

import AppCard from "@/components/AppCard";
import { useLanguage } from "@/components/LanguageProvider";
import type { StoreApp } from "@/lib/types";

type Props = {
  featured: StoreApp[];
  latest: StoreApp[];
  hasApps: boolean;
};

export default function HomeContent({ featured, latest, hasApps }: Props) {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const text = {
    destination: ar ? "وجهتك لعالم أندرويد" : "YOUR ANDROID DESTINATION",
    discover: ar ? "اكتشف تطبيقك المفضل القادم" : "Discover your next favorite app.",
    description: ar
      ? "اكتشف ألعاب أندرويد والتطبيقات المفيدة في مكان واحد. تعرّف على مطورين مستقلين واعثر على تجربتك القادمة."
      : "Explore Android games and useful applications, all in one place. Discover independent creators and find your next favorite experience.",
    search: ar ? "ابحث عن الألعاب والتطبيقات..." : "Search games and applications...",
    searchButton: ar ? "بحث" : "Search",
    reviewed: ar ? "قوائم تمت مراجعتها" : "Reviewed listings",
    easyDownloads: ar ? "تنزيلات سهلة" : "Easy downloads",
    androidDownloads: ar ? "تنزيلات أندرويد" : "Android downloads",
    explore: ar ? "استكشف" : "EXPLORE",
    featuredExperience: ar ? "تجربة مميزة" : "FEATURED EXPERIENCE",
    playBeyond: ar ? "العب بلا حدود" : "Play beyond limits.",
    gamesApps: ar ? "ألعاب · تطبيقات · اكتشف" : "Games · Apps · Discover",
    actionGames: ar ? "ألعاب أكشن" : "Action games",
    usefulApps: ar ? "تطبيقات مفيدة" : "Useful apps",
    handpicked: ar ? "اخترناها لك" : "HANDPICKED FOR YOU",
    featuredTitle: ar ? "ألعاب وتطبيقات مميزة" : "Featured apps & games",
    exploreAll: ar ? "استكشف الكل" : "Explore all",
    freshDrops: ar ? "أحدث الإضافات" : "FRESH DROPS",
    recentlyAdded: ar ? "أُضيف حديثًا" : "Recently added",
    latestDescription: ar
      ? "اكتشف أحدث الألعاب والتطبيقات."
      : "Discover the latest games and applications.",
    viewAll: ar ? "عرض الكل" : "View all",
    newComing: ar ? "هناك شيء مميز قادم!" : "Something exciting is coming!",
    preparing: ar
      ? "نعمل على تجهيز ألعاب وتطبيقات أندرويد رائعة لك. عُد قريبًا!"
      : "We are preparing amazing Android games and applications for you. Check back soon!",
    exploreMore: ar ? "اكتشف المزيد" : "EXPLORE MORE",
    findFavorite: ar ? "اعثر على ما تحبه." : "Find your next favorite.",
    categoriesDescription: ar
      ? "استكشف التصنيفات المختلفة واكتشف ألعابًا وتطبيقات مصممة لجهاز أندرويد الخاص بك."
      : "Explore different categories and discover games and applications made for your Android device.",
    exploreCategories: ar ? "استكشف التصنيفات" : "Explore categories",
  };

  return (
    <main className="overflow-hidden" dir={ar ? "rtl" : "ltr"}>
      {/* HERO SECTION */}
      <section className="hero-grid relative overflow-hidden border-b border-white/5">
        <div className="container-shell grid min-h-[500px] items-center gap-12 py-16 md:grid-cols-[1.1fr_.9fr] md:py-20">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
              {text.destination}
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-black leading-[1.3] tracking-tight sm:text-5xl md:text-6xl">
              {text.discover}
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
              {text.description}
            </p>

            <form
              action="/search"
              className="mt-8 flex w-full max-w-xl items-center gap-1 rounded-2xl border border-white/10 bg-[#080e1c] p-2 transition focus-within:border-blue-500/50"
            >
              <Search className="mx-2 shrink-0 text-slate-500" size={19} />

              <input
                name="q"
                type="search"
                placeholder={text.search}
                aria-label={text.search}
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button
                type="submit"
                className="shrink-0 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold transition hover:bg-blue-500 sm:px-6"
              >
                {text.searchButton}
              </button>
            </form>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                {text.reviewed}
              </span>

              <span className="flex items-center gap-2">
                <Zap size={16} className="text-amber-400" />
                {text.easyDownloads}
              </span>

              <span className="flex items-center gap-2">
                <Download size={16} className="text-blue-400" />
                {text.androidDownloads}
              </span>
            </div>
          </div>

          {/* HERO PREVIEW */}
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1b2b4c] to-[#101729] p-4 shadow-2xl sm:rounded-[30px] sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black tracking-widest">
                  KHABAR STORE
                </span>

                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-bold text-emerald-300">
                  {text.explore}
                </span>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-blue-600/80 to-violet-700/80 p-5 sm:mt-7 sm:p-6">
                <Gamepad2 size={42} />

                <p className="mt-10 text-xs font-bold tracking-widest text-blue-100">
                  {text.featuredExperience}
                </p>

                <h3 className="mt-2 text-3xl font-black">
                  {text.playBeyond}
                </h3>

                <p className="mt-3 text-xs text-blue-100">
                  {text.gamesApps}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/games"
                  className="rounded-xl border border-white/5 bg-white/[.04] p-4 transition hover:border-blue-400/30 hover:bg-white/[.07]"
                >
                  <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-blue-500/20">
                    <Gamepad2 size={18} />
                  </div>
                  <b className="text-xs">{text.actionGames}</b>
                </Link>

                <Link
                  href="/apps"
                  className="rounded-xl border border-white/5 bg-white/[.04] p-4 transition hover:border-violet-400/30 hover:bg-white/[.07]"
                >
                  <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-violet-500/20">
                    <Smartphone size={18} />
                  </div>
                  <b className="text-xs">{text.usefulApps}</b>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED APPS */}
      {featured.length > 0 && (
        <section className="container-shell py-14 sm:py-16">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold tracking-[.2em] text-blue-400">
                <Sparkles size={14} />
                {text.handpicked}
              </p>

              <h2 className="section-title mt-2">
                {text.featuredTitle}
              </h2>
            </div>

            <Link
              href="/games"
              className="flex shrink-0 items-center gap-2 text-xs font-bold text-blue-400 transition hover:text-blue-300 sm:text-sm"
            >
              {text.exploreAll}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </section>
      )}

      {/* RECENTLY ADDED */}
      <section className="container-shell py-14 sm:py-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-violet-400">
              {text.freshDrops}
            </p>

            <h2 className="section-title mt-2">
              {text.recentlyAdded}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {text.latestDescription}
            </p>
          </div>

          {hasApps && (
            <Link
              href="/apps"
              className="flex shrink-0 items-center gap-2 text-xs font-bold text-blue-400 transition hover:text-blue-300 sm:text-sm"
            >
              {text.viewAll}
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {latest.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {latest.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-white/[.02] px-5 py-14 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-500/10 text-blue-400">
              <Gamepad2 size={30} />
            </div>

            <h3 className="mt-5 text-xl font-bold">
              {text.newComing}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
              {text.preparing}
            </p>
          </div>
        )}
      </section>

      {/* CATEGORIES CTA */}
      <section className="container-shell pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-r from-blue-600/15 to-violet-600/15 p-7 sm:p-12">
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <p className="text-xs font-bold tracking-[.2em] text-blue-400">
              {text.exploreMore}
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              {text.findFavorite}
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">
              {text.categoriesDescription}
            </p>

            <Link
              href="/categories"
              className="primary-btn mt-6 inline-flex items-center gap-2"
            >
              {text.exploreCategories}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
