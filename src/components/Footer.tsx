"use client";

import Link from "next/link";
import {
  Gamepad2, Home, Smartphone, Grid3X3, Info, ShieldCheck,
  FileText, Mail, ArrowUp, Heart,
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
    <footer className="site-footer" dir={isArabic ? "rtl" : "ltr"}>
      <div className="footer-orange-corner footer-corner-left" />
      <div className="footer-orange-corner footer-corner-right" />
      <div className="container-shell">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link href="/" className="footer-brand">
              <img src="/khabar-logo.webp" alt="Khabar Store" />
              <span><b>KHABAR</b><strong>STORE</strong></span>
            </Link>
            <p>{t("description")}</p>
            <div className="footer-tagline">{t("discover")}</div>
          </div>
          <div className="footer-column">
            <h3>{t("explore")}</h3>
            {exploreLinks.map(({ label, href, icon: Icon }) => <Link key={href} href={href}><Icon size={16} />{label}</Link>)}
          </div>
          <div className="footer-column">
            <h3>{t("information")}</h3>
            {informationLinks.map(({ label, href, icon: Icon }) => <Link key={href} href={href}><Icon size={16} />{label}</Link>)}
          </div>
          <div className="footer-contact">
            <span className="footer-contact-icon"><Mail size={20} /></span>
            <b>{isArabic ? "تواصل معنا" : "Get in touch"}</b>
            <a href="mailto:khabarstore@gmail.com">khabarstore@gmail.com</a>
            <span>{isArabic ? "اكتشف. حمّل. استمتع." : "Discover. Download. Enjoy."}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {year} <b>Khabar Store</b>. {t("allRights")}</p>
          <span>{t("madeWith")} <Heart size={13} fill="currentColor" /> {t("forAndroid")}</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{t("backToTop")}<ArrowUp size={15} /></button>
        </div>
      </div>
    </footer>
  );
}
