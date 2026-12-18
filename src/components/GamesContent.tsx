
"use client";

import Link from "next/link";
import AppCard from "@/components/AppCard";
import { StoreApp } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Gamepad2,
  Search,
  Sparkles,
  ArrowLeft,
  Smartphone,
} from "lucide-react";

type GamesContentProps = {
  games: StoreApp[];
  featuredGames: StoreApp[];
};

export default function GamesContent({
  games,
  featuredGames,
}: GamesContentProps) {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#080b12] text-white"
    >
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-blue-600/10" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24">
          <div className="mb-5 flex items-center gap-2 text-sm text-purple-400">
            <Sparkles size={16} />
            <span>KHABAR STORE GAMING</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            {ar ? "اكتشف لعبتك" : "Discover Your Next"}
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {ar ? "المفضلة القادمة." : "Favorite Game."}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            {ar
              ? "استكشف ألعاب أندرويد الممتعة، واكتشف مغامرات جديدة واعثر على لعبتك المفضلة."
              : "Explore exciting Android games, discover new adventures, and find your next favorite experience."}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Gamepad2 className="text-purple-400" size={25} />
              <div>
                <p className="text-2xl font-bold">{games.length}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "إجمالي الألعاب" : "Total Games"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Sparkles className="text-blue-400" size={25} />
              <div>
                <p className="text-2xl font-bold">{featuredGames.length}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "ألعاب مميزة" : "Featured Games"}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/search?type=game"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-6 py-3 font-semibold transition hover:bg-purple-500"
          >
            <Search size={18} />
            {ar ? "ابحث عن لعبة" : "Find a Game"}
          </Link>
        </div>
      </section>

      {/* GAME COLLECTION */}
      <section className="mx-auto max-w-7xl px-5 py-14">
        {featuredGames.length > 0 && (
          <div className="mb-16">
            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold text-purple-400">
                {ar ? "اختياراتنا" : "EDITOR'S PICKS"}
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                {ar ? "ألعاب مميزة" : "Featured Games"}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredGames.map((game) => (
                <AppCard key={game.id} app={game} />
              ))}
            </div>
          </div>
        )}

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-400">
              {ar ? "مجموعة الألعاب" : "GAME COLLECTION"}
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              {ar ? "كل الألعاب" : "All Games"}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              {ar
                ? "استكشف جميع الألعاب المتاحة على متجر خبر."
                : "Explore all available games on Khabar Store."}
            </p>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
          >
            {ar ? "العودة للرئيسية" : "Back to Home"}
            <ArrowLeft
              size={16}
              className={ar ? "rotate-180" : ""}
            />
          </Link>
        </div>

        {games.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {games.map((game) => (
              <AppCard key={game.id} app={game} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
            <Gamepad2
              className="mx-auto mb-5 text-gray-500"
              size={48}
            />

            <h3 className="text-xl font-bold">
              {ar ? "لا توجد ألعاب متاحة حاليًا" : "No Games Available Yet"}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
              {ar
                ? "ستظهر الألعاب الجديدة هنا بمجرد نشرها. ترقب المزيد من التجارب الممتعة!"
                : "New games will appear here as soon as they are published. Stay tuned for exciting experiences!"}
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold transition hover:bg-purple-500"
            >
              {ar ? "استكشف المتجر" : "Explore Store"}
            </Link>
          </div>
        )}
      </section>

      {/* APPS PROMOTION */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-7 md:flex-row md:items-center md:p-10">
          <div>
            <div className="mb-3 flex items-center gap-2 text-purple-400">
              <Smartphone size={18} />
              <span className="text-xs font-bold">
                {ar ? "المزيد للاستكشاف" : "MORE TO EXPLORE"}
              </span>
            </div>

            <h2 className="text-2xl font-bold">
              {ar ? "هل تبحث عن تطبيقات مفيدة؟" : "Looking for useful apps?"}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              {ar
                ? "اكتشف تطبيقات تجعل حياتك اليومية أسهل."
                : "Discover applications that make your everyday life easier."}
            </p>
          </div>

          <Link
            href="/apps"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
          >
            {ar ? "استكشف التطبيقات" : "Explore Apps"}
          </Link>
        </div>
      </section>
    </div>
  );
}
