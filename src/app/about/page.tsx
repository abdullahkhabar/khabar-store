
"use client";

import Link from "next/link";
import {
  Gamepad2,
  Smartphone,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function About() {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const features = [
    {
      icon: Gamepad2,
      title: ar ? "اكتشاف الألعاب" : "Games Discovery",
      description: ar
        ? "استكشف ألعاب أندرويد ممتعة واكتشف تجارب جديدة تستحق التجربة."
        : "Explore interesting Android games and discover new experiences to enjoy.",
    },
    {
      icon: Smartphone,
      title: ar ? "تطبيقات مفيدة" : "Useful Applications",
      description: ar
        ? "اكتشف تطبيقات أندرويد عملية تساعدك في إنجاز مهامك اليومية."
        : "Find practical Android applications that make everyday tasks easier.",
    },
    {
      icon: ShieldCheck,
      title: ar ? "معلومات واضحة" : "Clear Information",
      description: ar
        ? "تصفح التطبيقات مع تفاصيل مهمة مثل الإصدار والحجم ومتطلبات أندرويد."
        : "Browse listings with useful details such as version, size, and Android requirements.",
    },
    {
      icon: Sparkles,
      title: ar ? "منصة مستقلة" : "Independent Platform",
      description: ar
        ? "مساحة متنامية لاكتشاف الألعاب والتطبيقات من المطورين المستقلين."
        : "A growing space for discovering games and applications from independent creators.",
    },
  ];

  return (
    <div
      className="container-shell py-16 md:py-24"
      dir={ar ? "rtl" : "ltr"}
    >
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-8 md:p-16">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm font-semibold text-indigo-300">
            <Sparkles size={16} />
            {ar ? "عن خبر ستور" : "ABOUT KHABAR STORE"}
          </div>

          <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">
            {ar ? (
              <>
                اكتشف.
                <span className="text-indigo-400"> العب.</span>
                <br />
                استمتع.
              </>
            ) : (
              <>
                Discover.
                <span className="text-indigo-400"> Play.</span>
                <br />
                Enjoy.
              </>
            )}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            {ar
              ? "خبر ستور منصة مستقلة لاكتشاف ألعاب وتطبيقات أندرويد. هدفنا هو تسهيل الوصول إلى التطبيقات المفيدة والألعاب المميزة."
              : "Khabar Store is an independent directory for discovering Android games and applications. Our goal is to make useful apps and creative games easier to discover."}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/games"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-bold text-white transition hover:bg-indigo-400"
            >
              {ar ? "اكتشف الألعاب" : "Explore Games"}
              <ArrowRight
                size={18}
                className={ar ? "rotate-180" : ""}
              />
            </Link>

            <Link
              href="/apps"
              className="rounded-xl border border-white/15 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              {ar ? "اكتشف التطبيقات" : "Explore Apps"}
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="grid gap-10 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-indigo-400">
            {ar ? "مهمتنا" : "Our Mission"}
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            {ar ? "نجعل الاكتشاف أسهل." : "Making discovery easier."}
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            {ar
              ? "نؤمن أن العثور على تطبيق مفيد أو لعبة ممتعة يجب أن يكون أمرًا بسيطًا. يجمع خبر ستور الألعاب والتطبيقات في مكان واحد، ليساعد الزوار على استكشاف المحتوى والعثور على ما يناسب اهتماماتهم."
              : "We believe finding a useful application or an enjoyable game should be simple. Khabar Store brings games and applications together in one place, helping visitors explore available experiences and find what interests them."}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-400">
            <Gamepad2 size={30} />
          </div>

          <h3 className="text-2xl font-black text-white">
            {ar ? (
              <>
                وجهة واحدة.
                <br />
                احتمالات بلا حدود.
              </>
            ) : (
              <>
                One destination.
                <br />
                Endless possibilities.
              </>
            )}
          </h3>

          <p className="mt-4 leading-7 text-slate-400">
            {ar
              ? "من الألعاب الترفيهية إلى الأدوات اليومية، اكتشف تجارب أندرويد بطريقة بسيطة ومنظمة."
              : "From entertaining games to everyday tools, discover Android experiences in a simple and organized way."}
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-10">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-indigo-400">
            {ar ? "ماذا نقدم؟" : "What We Offer"}
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            {ar ? "صُمم من أجل الاكتشاف" : "Built for discovery"}
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            {ar
              ? "كل شيء مصمم لجعل استكشاف محتوى أندرويد أسهل وأكثر متعة."
              : "Everything is designed to make exploring Android content straightforward and enjoyable."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-white/[0.05]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Developer */}
      <section className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center md:p-12">
        <p className="text-sm font-bold uppercase tracking-widest text-indigo-400">
          {ar ? "المطور" : "The Creator"}
        </p>

        <h2 className="mt-4 text-3xl font-black text-white">
          Khabar Studio
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-400">
          {ar
            ? "خبر ستور مشروع مستقل يهدف إلى تقريب ألعاب أندرويد والتطبيقات المفيدة من الأشخاص الذين يحبون اكتشاف تجارب رقمية جديدة."
            : "Khabar Store is an independent project created to bring Android games and useful applications closer to people who enjoy discovering new digital experiences."}
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 font-bold text-indigo-400 transition hover:text-indigo-300"
        >
          {ar ? "العودة للرئيسية" : "Back to Home"}
          <ArrowRight
            size={18}
            className={ar ? "rotate-180" : ""}
          />
        </Link>
      </section>
    </div>
  );
}
