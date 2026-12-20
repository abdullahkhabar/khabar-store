"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search, Menu, X, Gamepad2, Globe2, Home, Smartphone, Grid3X3,
  ChevronRight, ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const isArabic = lang === "ar";

  const navigation = [
    { name: t("home"), href: "/", icon: Home },
    { name: t("games"), href: "/games", icon: Gamepad2 },
    { name: t("apps"), href: "/apps", icon: Smartphone },
    { name: t("categories"), href: "/categories", icon: Grid3X3 },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = query.trim();
    if (!value) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  const toggleLanguage = () => setLang(isArabic ? "en" : "ar");

  return (
    <header className="site-header" dir={isArabic ? "rtl" : "ltr"}>
      <div className="container-shell header-inner">
        <Link href="/" className="header-brand" onClick={() => setOpen(false)} aria-label="Khabar Store home">
          <Image src="/khabar-logo.webp" alt="Khabar Store logo" width={58} height={58} priority className="header-logo" />
          <span className="header-brand-copy">
            <b>KHABAR</b>
            <strong>STORE</strong>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={`desktop-nav-link ${isActive(item.href) ? "is-active" : ""}`}>
                <Icon size={17} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="header-tools">
          <form onSubmit={handleSearch} className="header-search">
            <Search size={18} />
            <input
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search")}
              aria-label={t("search")}
            />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}
          </form>
          <button className="language-button" onClick={toggleLanguage} aria-label="Switch language">
            <Globe2 size={17} /><span>{isArabic ? "EN" : "AR"}</span>
          </button>
        </div>

        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}>
        <div className="container-shell mobile-menu-inner">
          <form onSubmit={handleSearch} className="mobile-search">
            <Search size={18} />
            <input name="q" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("search")} aria-label={t("search")} />
            <button type="submit" aria-label="Search"><ChevronRight size={19} /></button>
          </form>
          <nav className="mobile-menu-links">
            {navigation.map((item) => {
              const Icon = item.icon;
              return <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={isActive(item.href) ? "is-active" : ""}><Icon size={18} />{item.name}</Link>;
            })}
          </nav>
          <button className="mobile-language" onClick={toggleLanguage}><Globe2 size={17} />{isArabic ? "English" : "العربية"}</button>
        </div>
      </div>

      <nav className="mobile-bottom-nav" dir={isArabic ? "rtl" : "ltr"} aria-label="Mobile navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          return <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? "page" : undefined} className={isActive(item.href) ? "active" : ""}><Icon size={19} /><span>{item.name}</span></Link>;
        })}
      </nav>
    </header>
  );
}
