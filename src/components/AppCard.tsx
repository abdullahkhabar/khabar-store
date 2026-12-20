"use client";

import Link from "next/link";
import { Download, Star, Gamepad2, Smartphone, ArrowUpRight } from "lucide-react";
import type { StoreApp } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";

export default function AppCard({ app }: { app: StoreApp }) {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <article className="app-card" dir={isArabic ? "rtl" : "ltr"}>
      <Link href={`/app/${app.slug}`} className="app-card-main">
        <div className={`app-card-icon ${app.kind === "game" ? "game-icon" : "utility-icon"}`}>
          {app.icon_url ? (
            <img src={app.icon_url} alt={app.name} loading="lazy" />
          ) : app.kind === "game" ? <Gamepad2 size={31} /> : <Smartphone size={31} />}
        </div>
        <div className="app-card-info">
          <div className="app-card-title-row">
            <h3>{app.name}</h3>
            {app.featured && <span className="featured-tag">{isArabic ? "مميز" : "FEATURED"}</span>}
          </div>
          <p className="app-card-category">{app.category}</p>
          <div className="app-card-meta">
            <span><Star size={12} />{isArabic ? "جديد" : "New"}</span>
            <span>{app.size_label}</span>
          </div>
        </div>
        <span className="app-card-arrow"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="app-card-bottom">
        <span className="app-download-count"><Download size={13} />{app.downloads.toLocaleString(isArabic ? "ar-EG" : "en-US")}</span>
        <Link href={`/app/${app.slug}`} className="app-details-button">
          {isArabic ? "التفاصيل" : "Details"}
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
