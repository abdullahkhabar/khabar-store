
"use client";

import Link from "next/link";
import AppCard from "@/components/AppCard";
import { StoreApp } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Smartphone,
  Sparkles,
  Search,
  ArrowLeft,
  Gamepad2,
} from "lucide-react";

type AppsContentProps = {
  apps: StoreApp[];
  featuredApps: StoreApp[];
};

export default function AppsContent({
  apps,
  featuredApps,
}: AppsContentProps) {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#080b12] text-white"
    >
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/15 via-transparent to-blue-600/10" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24">
          <div className="mb-5 flex items-center gap-2 text-sm text-emerald-400">
            <Sparkles size={16} />
            <span>KHABAR STORE APPLICATIONS</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            {ar ? "تطبيقات تجعل" : "Apps That Make"}
            <span className="block bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              {ar ? "حياتك أسهل." : "Life Easier."}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            {ar
              ? "اكتشف تطبيقات أندرويد المفيدة، واستكشف أدوات جديدة وتطبيقات مصممة لتحسين تجربتك اليومية."
              : "Discover useful Android applications, explore new tools, and find apps designed to improve your everyday experience."}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Smartphone className="text-emerald-400" size={25} />
              <div>
                <p className="text-2xl font-bold">{apps.length}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "إجمالي التطبيقات" : "Total Apps"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Sparkles className="text-blue-400" size={25} />
              <div>
                <p className="text-2xl font-bold">{featuredApps.length}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "تطبيقات مميزة" : "Featured Apps"}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/search?type=app"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-6 py-3 font-semibold transition hover:bg-emerald-500"
          >
            <Search size={18} />
            {ar ? "ابحث عن تطبيق" : "Find an App"}
          </Link>
        </div>
      </section>

      {/* APPLICATION COLLECTION */}
      <section className="mx-auto max-w-7xl px-5 py-14">
        {featuredApps.length > 0 && (
          <div className="mb-16">
            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold text-emerald-400">
                {ar ? "اختياراتنا" : "EDITOR'S PICKS"}
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                {ar ? "تطبيقات مميزة" : "Featured Applications"}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredApps.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          </div>
        )}

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-400">
              {ar ? "مجموعة التطبيقات" : "APPLICATION COLLECTION"}
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              {ar ? "كل التطبيقات" : "All Applications"}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              {ar
                ? "استكشف جميع التطبيقات المتاحة على متجر خبر."
                : "Explore all available applications on Khabar Store."}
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

        {apps.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {apps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
            <Smartphone
              className="mx-auto mb-5 text-gray-500"
              size={48}
            />

            <h3 className="text-xl font-bold">
              {ar
                ? "لا توجد تطبيقات متاحة حاليًا"
                : "No Applications Available Yet"}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
              {ar
                ? "ستظهر التطبيقات الجديدة هنا بمجرد نشرها. ترقب المزيد من الأدوات والتجارب المفيدة!"
                : "New applications will appear here as soon as they are published. Stay tuned for useful tools and experiences!"}
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold transition hover:bg-emerald-500"
            >
              {ar ? "استكشف المتجر" : "Explore Store"}
            </Link>
          </div>
        )}
      </section>

      {/* GAMES PROMOTION */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-600/10 to-blue-600/10 p-7 md:flex-row md:items-center md:p-10">
          <div>
            <div className="mb-3 flex items-center gap-2 text-emerald-400">
              <Gamepad2 size={18} />
              <span className="text-xs font-bold">
                {ar ? "مستعد للمغامرة؟" : "READY FOR AN ADVENTURE?"}
              </span>
            </div>

            <h2 className="text-2xl font-bold">
              {ar ? "هل تبحث عن ألعاب أندرويد؟" : "Looking for Android games?"}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              {ar
                ? "استكشف ألعابًا ممتعة واكتشف لعبتك المفضلة القادمة."
                : "Explore exciting games and discover your next favorite."}
            </p>
          </div>

          <Link
            href="/games"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
          >
            {ar ? "استكشف الألعاب" : "Explore Games"}
          </Link>
        </div>
      </section>
    </div>
  );
}
