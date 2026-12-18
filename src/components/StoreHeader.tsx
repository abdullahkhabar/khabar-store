
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  Menu,
  X,
  Gamepad2,
  Globe2,
  Home,
  Smartphone,
  Grid3X3,
  ChevronRight,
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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = query.trim();

    if (!value) return;

    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  const toggleLanguage = () => {
    setLang(isArabic ? "en" : "ar");
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090D19]/95 shadow-lg shadow-black/10 backdrop-blur-2xl"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div className="container-shell flex h-[66px] items-center justify-between gap-3 sm:h-[76px]">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <span className="brand-mark grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xl font-black text-white shadow-lg transition duration-300 group-hover:scale-105 sm:h-11 sm:w-11 sm:text-2xl">
              K
            </span>

            <span className="min-w-0">
              <b className="block whitespace-nowrap text-[15px] font-black tracking-wide text-white sm:text-lg">
                KHABAR <span className="text-cyan-400">STORE</span>
              </b>
              <small className="hidden text-[9px] tracking-[.16em] text-slate-500 sm:block sm:text-[10px]">
                DISCOVER · PLAY · ENJOY
              </small>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {item.name}
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-cyan-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <form
              onSubmit={handleSearch}
              className="flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 transition focus-within:border-blue-500/50"
            >
              <Search size={16} className="shrink-0 text-slate-500" />
              <input
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search")}
                className="w-36 bg-transparent px-2 text-sm text-white outline-none placeholder:text-slate-500 xl:w-48"
              />
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-slate-500 hover:text-white"
                >
                  <X size={15} />
                </button>
              )}
            </form>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-slate-300 transition hover:border-blue-500/30 hover:text-white"
              aria-label="Switch language"
              title={t("language")}
            >
              <Globe2 size={17} />
              <span className="text-xs font-bold">
                {isArabic ? "EN" : "AR"}
              </span>
            </button>
          </div>

          <button
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <div
          className={`overflow-hidden border-t border-white/[0.08] bg-[#0b1120] transition-all duration-300 lg:hidden ${
            open
              ? "max-h-[460px] opacity-100"
              : "max-h-0 border-t-transparent opacity-0"
          }`}
        >
          <div className="container-shell space-y-4 py-5">
            <form
              onSubmit={handleSearch}
              className="flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 focus-within:border-blue-500/50"
            >
              <Search size={18} className="shrink-0 text-slate-500" />
              <input
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search")}
                className="mx-3 min-w-0 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                aria-label="Search"
                className="shrink-0 text-blue-400"
              >
                <ChevronRight size={19} />
              </button>
            </form>

            <nav className="grid grid-cols-2 gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center gap-2 rounded-xl px-3 py-3 transition ${
                      active
                        ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                        : "text-slate-300 hover:bg-white/[0.05]"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-xs font-semibold">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs text-slate-500">{t("language")}</span>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-xs font-bold text-slate-300 hover:text-white"
              >
                <Globe2 size={15} />
                {isArabic ? "English" : "العربية"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        className="mobile-bottom-nav lg:hidden"
        dir={isArabic ? "rtl" : "ltr"}
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={active ? "page" : undefined}
              className={`mobile-nav-item ${active ? "active" : ""}`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
