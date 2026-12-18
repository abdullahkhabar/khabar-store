
"use client";

import Link from "next/link";
import {
  Gamepad2,
  Home,
  Smartphone,
  Grid3X3,
  Info,
  ShieldCheck,
  FileText,
  Mail,
  ArrowUp,
  Heart,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const year = new Date().getFullYear();
  const { lang, t } = useLanguage();
  const isArabic = lang === "ar";

  const exploreLinks = [
    { label: t("home"), href: "/", icon: Home },
    { label: t("games"), href: "/games", icon: Gamepad2 },
    { label: t("apps"), href: "/apps", icon: Smartphone },
    { label: t("categories"), href: "/categories", icon: Grid3X3 },
  ];

  const informationLinks = [
    { label: t("about"), href: "/about", icon: Info },
    { label: t("privacy"), href: "/privacy", icon: ShieldCheck },
    { label: t("terms"), href: "/terms", icon: FileText },
    { label: t("contact"), href: "/contact", icon: Mail },
  ];

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="relative mt-24 overflow-hidden border-t border-white/[0.08] bg-[#080B14] text-white"
    >
      <div className="pointer-events-none absolute -top-40 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[100px]" />

      <div className="container-shell relative">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20 transition group-hover:scale-105">
                <Gamepad2 size={26} />
              </span>

              <span>
                <b className="block text-xl font-black tracking-wide">
                  KHABAR <span className="text-blue-400">STORE</span>
                </b>
                <small className="text-[10px] tracking-[.22em] text-slate-500">
                  {t("discover")}
                </small>
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              {t("description")}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/games"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-blue-500/40 hover:text-blue-400"
              >
                <Gamepad2 size={15} />
                {t("exploreGames")}
              </Link>

              <Link
                href="/apps"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-blue-500/40 hover:text-blue-400"
              >
                <Smartphone size={15} />
                {t("exploreApps")}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles size={16} className="text-blue-400" />
              {t("explore")}
            </h3>

            <div className="mt-6 grid gap-4">
              {exploreLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3 text-sm text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
                  >
                    <Icon size={16} className="text-slate-600 transition group-hover:text-blue-400" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <Info size={16} className="text-blue-400" />
              {t("information")}
            </h3>

            <div className="mt-6 grid gap-4">
              {informationLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3 text-sm text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
                  >
                    <Icon size={16} className="text-slate-600 transition group-hover:text-blue-400" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-amber-500/10 bg-amber-500/[0.04] p-5 sm:flex-row sm:items-center">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-400">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h4 className="text-sm font-bold text-amber-300">
              {t("downloadResponsibly")}
            </h4>
            <p className="mt-1 text-xs leading-6 text-slate-400">
              {t("safety")}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/[0.07] py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-center text-xs text-slate-500 md:text-left">
            © {year}{" "}
            <span className="font-bold text-slate-300">Khabar Store</span>.
            {" "}{t("allRights")}
          </p>

          <div className="flex items-center justify-center gap-1 text-xs text-slate-500">
            {t("madeWith")}
            <Heart size={13} className="mx-1 fill-red-500 text-red-500" />
            {t("forAndroid")}
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mx-auto flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-400 transition hover:border-blue-500/30 hover:text-white md:mx-0"
          >
            {t("backToTop")}
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
