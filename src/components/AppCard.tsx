
"use client";

import Link from "next/link";
import { Download, Star, Gamepad2, Smartphone } from "lucide-react";
import { StoreApp } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";

export default function AppCard({ app }: { app: StoreApp }) {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <article className="app-card group min-w-0" dir={isArabic ? "rtl" : "ltr"}>
      <Link
        href={`/app/${app.slug}`}
        className="flex min-w-0 items-start gap-3 sm:gap-4"
      >
        <div
          className={`app-icon h-[60px] w-[60px] sm:h-[68px] sm:w-[68px] ${
            app.kind === "game"
              ? "from-blue-500/30 to-violet-600/30"
              : "from-cyan-500/20 to-blue-600/30"
          }`}
        >
          {app.icon_url ? (
            <img
              src={app.icon_url}
              alt={app.name}
              loading="lazy"
              className="h-full w-full rounded-2xl object-cover"
            />
          ) : app.kind === "game" ? (
            <Gamepad2 size={27} />
          ) : (
            <Smartphone size={27} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h3 className="max-w-full break-words font-bold text-white transition group-hover:text-cyan-300">
              {app.name}
            </h3>

            {app.featured && (
              <span className="shrink-0 rounded-full bg-blue-500/15 px-2 py-1 text-[9px] font-bold text-blue-300">
                {isArabic ? "مميز" : "FEATURED"}
              </span>
            )}
          </div>

          <p className="mt-1 break-words text-xs text-slate-400">
            {app.category} · {app.developer}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Star size={12} className="text-amber-400" />
              {isArabic ? "جديد" : "New"}
            </span>

            <span>{app.size_label}</span>

            <span className="flex items-center gap-1">
              <Download size={12} />
              {app.downloads.toLocaleString(isArabic ? "ar-EG" : "en-US")}
            </span>
          </div>
        </div>
      </Link>

      <Link
        href={`/app/${app.slug}`}
        className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 py-2.5 text-xs font-bold text-blue-300 transition hover:bg-blue-500 hover:text-white"
      >
        <Download size={14} />
        {isArabic ? "عرض التفاصيل" : "View details"}
      </Link>
    </article>
  );
}
