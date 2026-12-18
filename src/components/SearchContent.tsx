
"use client";

import Link from "next/link";
import AppCard from "@/components/AppCard";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Search,
  Gamepad2,
  Smartphone,
  Package,
  ArrowLeft,
  SlidersHorizontal,
} from "lucide-react";
import { StoreApp } from "@/lib/types";

type SearchContentProps = {
  q: string;
  type: string;
  results: StoreApp[];
  allCount: number;
  gamesCount: number;
  appsCount: number;
};

export default function SearchContent({
  q,
  type,
  results,
  allCount,
  gamesCount,
  appsCount,
}: SearchContentProps) {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const filters = [
    {
      label: ar ? "الكل" : "All",
      value: "all",
      count: allCount,
      icon: Package,
    },
    {
      label: ar ? "الألعاب" : "Games",
      value: "game",
      count: gamesCount,
      icon: Gamepad2,
    },
    {
      label: ar ? "التطبيقات" : "Apps",
      value: "app",
      count: appsCount,
      icon: Smartphone,
    },
  ];

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="container-shell min-h-[70vh] py-10 sm:py-14"
    >
      {/* HEADER */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101a30] p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            <Search size={15} />
            {ar ? "اكتشف شيئًا جديدًا" : "Discover something new"}
          </div>

          <h1 className="mt-5 text-3xl font-black text-white sm:text-4xl md:text-5xl">
            {ar ? "اعثر على تجربتك" : "Find your next"}
            <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              {ar ? "المفضلة القادمة." : "favorite experience."}
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            {ar
              ? "ابحث بين ألعاب وتطبيقات أندرويد، واعثر على ما تحتاجه واكتشف أشياء جديدة."
              : "Search through Android games and applications. Find what you need and discover something new."}
          </p>

          <form
            action="/search"
            method="GET"
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <input type="hidden" name="type" value={type} />

            <div className="flex min-h-14 flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1425] px-4 transition focus-within:border-blue-500/50">
              <Search size={20} className="shrink-0 text-blue-400" />

              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder={
                  ar
                    ? "ابحث عن ألعاب أو تطبيقات أو مطورين..."
                    : "Search games, apps, developers..."
                }
                aria-label={ar ? "البحث عن الألعاب والتطبيقات" : "Search games and applications"}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              className="min-h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 text-sm font-black text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              {ar ? "بحث" : "Search"}
            </button>
          </form>
        </div>
      </section>

      {/* RESULTS HEADER */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              <SlidersHorizontal size={14} />
              {ar ? "فلاتر البحث" : "Search filters"}
            </div>

            <h2 className="mt-3 text-2xl font-black text-white">
              {q
                ? ar
                  ? "نتائج البحث"
                  : "Search results"
                : ar
                  ? "استكشف المتجر"
                  : "Explore the store"}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {q
                ? ar
                  ? `نتائج البحث عن "${q}"`
                  : `Showing results for "${q}"`
                : ar
                  ? "تصفح جميع الألعاب والتطبيقات المتاحة."
                  : "Browse all available games and applications."}
            </p>
          </div>

          <div className="text-sm text-slate-400">
            <span className="font-black text-white">
              {results.length}
            </span>{" "}
            {ar
              ? "نتيجة"
              : results.length === 1
                ? "result found"
                : "results found"}
          </div>
        </div>

        {/* FILTERS */}
        <div className="mt-6 flex flex-wrap gap-3">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const active = type === filter.value;

            return (
              <Link
                key={filter.value}
                href={`/search?q=${encodeURIComponent(q)}&type=${filter.value}`}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition ${
                  active
                    ? "border-blue-500/40 bg-blue-500/10 text-blue-300"
                    : "border-white/10 bg-[#101827] text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <Icon size={15} />
                {filter.label}
                <span className="rounded-md bg-white/5 px-2 py-1 text-[10px]">
                  {filter.count}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* RESULTS */}
      <section className="mt-8">
        {results.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#101827] px-5 py-16 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl border border-white/10 bg-white/5">
              <Search size={34} className="text-slate-500" />
            </div>

            <h3 className="mt-6 text-xl font-black text-white">
              {ar ? "لم يتم العثور على نتائج" : "No results found"}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
              {ar
                ? "لم نتمكن من العثور على شيء يطابق بحثك. جرب اسمًا أو تصنيفًا أو اسم مطور آخر."
                : "We couldn't find anything matching your search. Try another name, category, or developer."}
            </p>

            <Link
              href="/search"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              {ar ? "استكشف كل التطبيقات" : "Explore all apps"}
              <ArrowLeft
                size={16}
                className={ar ? "" : "rotate-180"}
              />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
