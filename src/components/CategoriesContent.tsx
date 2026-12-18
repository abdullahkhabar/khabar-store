
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Gamepad2,
  Smartphone,
  Grid3X3,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

type Category = {
  name: string;
  count: number;
  hasGames: boolean;
};

type CategoriesContentProps = {
  categories: Category[];
  gamesCount: number;
  appsCount: number;
};

export default function CategoriesContent({
  categories,
  gamesCount,
  appsCount,
}: CategoriesContentProps) {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#080b12] text-white"
    >
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-transparent to-purple-600/10" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24">
          <div className="mb-5 flex items-center gap-2 text-sm text-blue-400">
            <Sparkles size={16} />
            <span>EXPLORE KHABAR STORE</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            {ar ? "استكشف التصنيفات" : "Explore Categories"}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            {ar
              ? "اكتشف الألعاب والتطبيقات المنظمة حسب التصنيفات. اعثر على تجربتك المفضلة القادمة."
              : "Discover games and applications organized into categories. Find your next favorite experience."}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Grid3X3 className="text-blue-400" />
              <div>
                <p className="text-2xl font-bold">{categories.length}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "التصنيفات" : "Categories"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Gamepad2 className="text-purple-400" />
              <div>
                <p className="text-2xl font-bold">{gamesCount}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "الألعاب" : "Games"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <Smartphone className="text-emerald-400" />
              <div>
                <p className="text-2xl font-bold">{appsCount}</p>
                <p className="text-xs text-gray-400">
                  {ar ? "التطبيقات" : "Applications"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-400">
              {ar ? "تصفح المجموعة" : "BROWSE COLLECTION"}
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              {ar ? "كل التصنيفات" : "All Categories"}
            </h2>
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

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category, index) => {
              const Icon = category.hasGames ? Gamepad2 : Smartphone;

              return (
                <Link
                  key={category.name}
                  href={`/search?q=${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/[0.06]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                      <Icon size={27} />
                    </div>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold transition group-hover:text-blue-400">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {category.count}{" "}
                    {ar
                      ? "عنصر متاح"
                      : category.count === 1
                        ? "item available"
                        : "items available"}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                    <span className="text-gray-500">
                      {ar ? "استكشف المجموعة" : "Explore collection"}
                    </span>

                    <ArrowLeft
                      size={17}
                      className={`text-blue-400 transition group-hover:-translate-x-1 ${
                        ar ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
            <Grid3X3
              className="mx-auto mb-5 text-gray-500"
              size={42}
            />

            <h3 className="text-xl font-bold">
              {ar ? "لا توجد تصنيفات بعد" : "No Categories Yet"}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
              {ar
                ? "ستظهر التصنيفات هنا عند إضافة الألعاب والتطبيقات إلى المتجر."
                : "Categories will appear here when games and applications are added to the store."}
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500"
            >
              {ar ? "استكشف المتجر" : "Explore Store"}
            </Link>
          </div>
        )}
      </section>

      {/* DISCOVER MORE */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-7 md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold">
                {ar ? "اكتشف المزيد" : "Discover More"}
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                {ar
                  ? "تصفح جميع الألعاب والتطبيقات المتاحة."
                  : "Browse all available games and applications."}
              </p>
            </div>

            <Link
              href="/search"
              className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
            >
              {ar ? "تصفح كل المحتوى" : "Browse Everything"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
