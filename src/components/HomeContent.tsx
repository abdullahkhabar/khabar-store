"use client";

import Link from "next/link";
import {
  ArrowRight,
  Gamepad2,
  Smartphone,
  ShieldCheck,
  Zap,
  Download,
  Sparkles,
  Search,
  Grid3X3,
  Star,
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

  const allApps = Array.from(
    new Map([...featured, ...latest].map((app) => [app.id, app])).values()
  );
  const games = allApps.filter((app) => app.kind === "game").slice(0, 5);
  const apps = allApps.filter((app) => app.kind === "app").slice(0, 5);
  const recent = latest.slice(0, 6);

  const text = {
    eyebrow: ar ? "مرحبًا بك في متجر خبر" : "WELCOME TO KHABAR STORE",
    titleA: ar ? "مغامرتك" : "YOUR NEXT",
    titleB: ar ? "القادمة تبدأ هنا" : "ADVENTURE",
    description: ar
      ? "اكتشف ألعابًا ممتعة وتطبيقات مفيدة لجهاز أندرويد. كل ما تحتاجه في مكان واحد."
      : "Discover amazing games and useful apps for your Android device. Everything you need, all in one place.",
    browse: ar ? "تصفح المتجر" : "Browse Store",
    categories: ar ? "كل التصنيفات" : "Explore Categories",
    popularGames: ar ? "ألعاب مميزة" : "Popular Games",
    usefulApps: ar ? "تطبيقات مفيدة" : "Useful Apps",
    viewAll: ar ? "عرض الكل" : "View all",
    latest: ar ? "وصل حديثًا" : "JUST ARRIVED",
    latestTitle: ar ? "أحدث الإضافات" : "Recently Added",
    emptyGames: ar ? "ألعاب جديدة قريبًا" : "New games coming soon",
    emptyApps: ar ? "تطبيقات جديدة قريبًا" : "New apps coming soon",
    emptyText: ar
      ? "نعمل على إضافة اختيارات جديدة. ارجع قريبًا لاكتشافها."
      : "We are adding more great picks. Check back soon to discover them.",
    trust: ar ? "تجربة سهلة وآمنة" : "A smoother Android experience",
    trustText: ar
      ? "اكتشف التفاصيل قبل التنزيل، وتصفح الألعاب والتطبيقات بسهولة."
      : "Explore clear app details and find your next download with ease.",
    search: ar ? "ابحث عن لعبة أو تطبيق..." : "Search apps & games...",
    searchButton: ar ? "بحث" : "Search",
    featured: ar ? "اختيارات مميزة" : "HANDPICKED FOR YOU",
    exploreMore: ar ? "اكتشف المزيد" : "FIND YOUR NEXT FAVORITE",
    exploreDescription: ar
      ? "تصفح التصنيفات واكتشف محتوى يناسب اهتماماتك."
      : "Browse categories and discover something made for you.",
  };

  const EmptyState = ({ title }: { title: string }) => (
    <div className="home-empty">
      <span className="home-empty-icon"><Gamepad2 size={25} /></span>
      <h3>{title}</h3>
      <p>{text.emptyText}</p>
    </div>
  );

  return (
    <main className="home-page" dir={ar ? "rtl" : "ltr"}>
      <section className="home-hero">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="container-shell hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span />{text.eyebrow}</p>
            <h1>
              {text.titleA}
              <span>{text.titleB}</span>
            </h1>
            <p className="hero-description">{text.description}</p>

            <form action="/search" className="hero-search">
              <Search size={19} />
              <input name="q" type="search" placeholder={text.search} aria-label={text.search} />
              <button type="submit">{text.searchButton}</button>
            </form>

            <div className="hero-actions">
              <Link href="/apps" className="btn-orange">
                <Download size={18} />
                {text.browse}
                <ArrowRight size={17} />
              </Link>
              <Link href="/categories" className="btn-outline">
                <Grid3X3 size={17} />
                {text.categories}
              </Link>
            </div>

            <div className="hero-trust">
              <span><ShieldCheck size={16} />{ar ? "تفاصيل واضحة" : "Clear app details"}</span>
              <span><Zap size={16} />{ar ? "تصفح سريع" : "Easy discovery"}</span>
              <span><Smartphone size={16} />Android</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Khabar Store logo artwork">
            <div className="hero-art-glow" />
            <div className="hero-device">
              <div className="device-top"><span /><span /></div>
              <img src="/khabar-logo.webp" alt="Khabar Store" />
              <div className="device-caption">
                <b>KHABAR STORE</b>
                <small>DISCOVER · PLAY · ENJOY</small>
              </div>
            </div>
            <div className="float-chip chip-games"><Gamepad2 size={20} /><span>{ar ? "ألعاب" : "Games"}</span></div>
            <div className="float-chip chip-apps"><Smartphone size={19} /><span>{ar ? "تطبيقات" : "Apps"}</span></div>
            <div className="hero-spark spark-one">✦</div>
            <div className="hero-spark spark-two">✦</div>
          </div>
        </div>
      </section>

      <section className="container-shell home-trust-strip">
        <div className="trust-strip-icon"><ShieldCheck size={22} /></div>
        <div>
          <b>{text.trust}</b>
          <p>{text.trustText}</p>
        </div>
        <span className="trust-strip-mark">KHABAR <i>STORE</i></span>
      </section>

      <section className="container-shell home-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker"><Gamepad2 size={15} />{text.featured}</p>
            <h2>{text.popularGames}</h2>
          </div>
          <Link href="/games" className="section-link">{text.viewAll}<ArrowRight size={16} /></Link>
        </div>
        {games.length ? (
          <div className="home-card-grid">
            {games.map((app) => <AppCard key={app.id} app={app} />)}
          </div>
        ) : <EmptyState title={text.emptyGames} />}
      </section>

      <section className="container-shell home-section home-apps-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker blue-kicker"><Smartphone size={15} />{text.featured}</p>
            <h2>{text.usefulApps}</h2>
          </div>
          <Link href="/apps" className="section-link blue-link">{text.viewAll}<ArrowRight size={16} /></Link>
        </div>
        {apps.length ? (
          <div className="home-card-grid">
            {apps.map((app) => <AppCard key={app.id} app={app} />)}
          </div>
        ) : <EmptyState title={text.emptyApps} />}
      </section>

      {recent.length > 0 && (
        <section className="container-shell home-section recent-section">
          <div className="section-heading">
            <div>
              <p className="section-kicker"><Sparkles size={15} />{text.latest}</p>
              <h2>{text.latestTitle}</h2>
            </div>
            <Link href="/apps" className="section-link">{text.viewAll}<ArrowRight size={16} /></Link>
          </div>
          <div className="home-card-grid">
            {recent.map((app) => <AppCard key={app.id} app={app} />)}
          </div>
        </section>
      )}

      <section className="container-shell home-bottom-cta">
        <div className="cta-copy">
          <span>{text.exploreMore}</span>
          <h2>{text.exploreDescription}</h2>
        </div>
        <Link href="/categories" className="btn-orange">{text.categories}<ArrowRight size={17} /></Link>
        <div className="cta-decoration">K</div>
      </section>
    </main>
  );
}
