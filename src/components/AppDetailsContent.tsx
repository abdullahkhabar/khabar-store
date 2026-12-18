
"use client";

import Link from "next/link";
import {
  Download,
  ShieldCheck,
  Smartphone,
  CalendarDays,
  HardDrive,
  Gamepad2,
  ArrowLeft,
  ArrowUpRight,
  Package,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import type { StoreApp } from "@/lib/types";

type Props = {
  app: StoreApp;
  relatedApps: StoreApp[];
  downloadUrl: string;
};

const translations = {
  en: {
    home: "Home",
    games: "Games",
    apps: "Apps",
    featured: "Featured",
    developedBy: "Developed by",
    unknown: "Unknown",
    unknownSize: "Unknown size",
    downloads: "Downloads",
    downloadApk: "Download APK",
    downloadUnavailable: "Download unavailable",
    apkPackage: "Android application package",
    quickInfo: "Quick application information",
    appSize: "App size",
    androidVersion: "Android version",
    latestVersion: "Latest version",
    aboutGame: "About this game",
    aboutApp: "About this app",
    noDescription: "No description available yet.",
    screenshots: "Screenshots",
    images: "images",
    gameInfo: "Game information",
    appInfo: "App information",
    fileSize: "File size",
    minimumAndroid: "Minimum Android",
    addedToStore: "Added to store",
    developer: "Developer",
    version: "Version",
    notSpecified: "Not specified",
    installationGuide: "Installation guide",
    installationText:
      "Download the APK file and open it on your Android device to install the application. Follow the instructions shown by your device.",
    discoverMore: "Discover more",
    youMayLike: "You may also like",
    viewAll: "View all",
    uncategorized: "Uncategorized",
    sizeNotSpecified: "Size not specified",
    securityNotice: "Important security notice",
    securityText:
      "APK files are installed outside Google Play. Only install applications from developers you trust. Review the app permissions and your device security warnings before installing.",
    backTo: "Back to",
  },
  ar: {
    home: "الرئيسية",
    games: "الألعاب",
    apps: "التطبيقات",
    featured: "مميز",
    developedBy: "تم التطوير بواسطة",
    unknown: "غير معروف",
    unknownSize: "حجم غير معروف",
    downloads: "عملية تنزيل",
    downloadApk: "تحميل APK",
    downloadUnavailable: "التنزيل غير متاح",
    apkPackage: "ملف تطبيق أندرويد",
    quickInfo: "معلومات سريعة عن التطبيق",
    appSize: "حجم التطبيق",
    androidVersion: "إصدار أندرويد",
    latestVersion: "أحدث إصدار",
    aboutGame: "عن اللعبة",
    aboutApp: "عن التطبيق",
    noDescription: "لا يوجد وصف متاح حاليًا.",
    screenshots: "لقطات الشاشة",
    images: "صور",
    gameInfo: "معلومات اللعبة",
    appInfo: "معلومات التطبيق",
    fileSize: "حجم الملف",
    minimumAndroid: "الحد الأدنى لأندرويد",
    addedToStore: "تاريخ الإضافة للمتجر",
    developer: "المطور",
    version: "الإصدار",
    notSpecified: "غير محدد",
    installationGuide: "دليل التثبيت",
    installationText:
      "قم بتحميل ملف APK وافتحه على جهاز أندرويد لتثبيت التطبيق. اتبع التعليمات التي تظهر على جهازك.",
    discoverMore: "اكتشف المزيد",
    youMayLike: "قد يعجبك أيضًا",
    viewAll: "عرض الكل",
    uncategorized: "بدون تصنيف",
    sizeNotSpecified: "الحجم غير محدد",
    securityNotice: "تنبيه أمني مهم",
    securityText:
      "يتم تثبيت ملفات APK من خارج متجر Google Play. لا تثبت التطبيقات إلا من المطورين الذين تثق بهم. راجع أذونات التطبيق وتحذيرات الأمان على جهازك قبل التثبيت.",
    backTo: "العودة إلى",
  },
};

function formatDate(date?: string, lang: "en" | "ar" = "en") {
  if (!date) return translations[lang].notSpecified;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return translations[lang].notSpecified;
  }

  return new Intl.DateTimeFormat(
    lang === "ar" ? "ar-EG" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  ).format(parsedDate);
}

export default function AppDetailsContent({
  app,
  relatedApps,
  downloadUrl,
}: Props) {
  const { lang } = useLanguage();

  const ar = lang === "ar";
  const t = translations[lang];

  const isGame = app.kind === "game";
  const sectionLink = isGame ? "/games" : "/apps";
  const numberLocale = ar ? "ar-EG" : "en-US";

  const downloadCount = (app.downloads || 0).toLocaleString(numberLocale);

  const infoItems = [
    {
      icon: HardDrive,
      label: t.fileSize,
      value: app.size_label || t.notSpecified,
    },
    {
      icon: Smartphone,
      label: t.minimumAndroid,
      value: app.min_android || t.notSpecified,
    },
    {
      icon: CalendarDays,
      label: t.addedToStore,
      value: formatDate(app.created_at, lang),
    },
    {
      icon: ShieldCheck,
      label: t.developer,
      value: app.developer || t.unknown,
    },
    {
      icon: Package,
      label: t.version,
      value: app.version || "1.0.0",
    },
  ];

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="container-shell py-6 sm:py-8 md:py-12"
    >
      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="mb-7 flex flex-wrap items-center gap-2 text-xs text-slate-500"
      >
        <Link href="/" className="transition hover:text-blue-400">
          {t.home}
        </Link>

        <span aria-hidden="true">/</span>

        <Link
          href={sectionLink}
          className="transition hover:text-blue-400"
        >
          {isGame ? t.games : t.apps}
        </Link>

        <span aria-hidden="true">/</span>

        <span
          aria-current="page"
          className="max-w-[180px] truncate font-medium text-slate-300"
        >
          {app.name}
        </span>
      </nav>

      {/* PRODUCT HERO */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#101a30] sm:rounded-[30px]">
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-violet-600/15 blur-[100px]" />

        <div className="relative grid gap-8 p-5 sm:p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div className="flex min-w-0 flex-col gap-6 sm:flex-row sm:items-center">
            {/* APP ICON */}
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-blue-500/30 to-violet-600/30 shadow-2xl sm:h-32 sm:w-32 md:h-36 md:w-36">
              {app.icon_url ? (
                <img
                  src={app.icon_url}
                  alt={`${app.name} icon`}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  {isGame ? (
                    <Gamepad2 size={52} className="text-blue-300" />
                  ) : (
                    <Smartphone size={52} className="text-blue-300" />
                  )}
                </div>
              )}
            </div>

            {/* TITLE AND DETAILS */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-blue-300">
                  {isGame ? t.games : t.apps}
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium text-slate-300">
                  {app.category || t.uncategorized}
                </span>

                {app.featured && (
                  <span className="flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[10px] font-bold text-amber-300">
                    <Sparkles size={11} />
                    {t.featured}
                  </span>
                )}
              </div>

              <h1 className="mt-4 break-words text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
                {app.name}
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                {t.developedBy}{" "}
                <span className="font-semibold text-slate-200">
                  {app.developer || t.unknown}
                </span>
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <Package size={15} className="text-blue-400" />
                  v{app.version || "1.0.0"}
                </span>

                <span className="flex items-center gap-2">
                  <HardDrive size={15} className="text-blue-400" />
                  {app.size_label || t.unknownSize}
                </span>

                <span className="flex items-center gap-2">
                  <Download size={15} className="text-blue-400" />
                  {downloadCount} {t.downloads}
                </span>
              </div>
            </div>
          </div>

          {/* DOWNLOAD BUTTON */}
          <div className="relative flex flex-col gap-3 md:min-w-[220px]">
            {app.apk_path ? (
              <a
                href={downloadUrl}
                className="group flex min-h-[58px] items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-sm font-black text-white shadow-xl shadow-blue-950/40 transition hover:-translate-y-1 hover:brightness-110 active:scale-[0.98]"
                aria-label={`${t.downloadApk} ${app.name}`}
              >
                <Download
                  size={21}
                  className="transition group-hover:translate-y-0.5"
                />
                {t.downloadApk}
              </a>
            ) : (
              <div
                className="rounded-2xl border border-amber-400/20 bg-amber-400/10 px-5 py-4 text-center text-sm font-bold text-amber-200"
                role="status"
              >
                {t.downloadUnavailable}
              </div>
            )}

            <p className="text-center text-[10px] text-slate-500">
              {t.apkPackage}
            </p>
          </div>
        </div>
      </section>

      {/* QUICK INFORMATION */}
      <section
        aria-label={t.quickInfo}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        <div className="rounded-2xl border border-white/10 bg-[#101827] p-4">
          <Download size={19} className="text-blue-400" />
          <p className="mt-3 break-words text-xl font-black text-white">
            {downloadCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t.downloads}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-4">
          <HardDrive size={19} className="text-violet-400" />
          <p className="mt-3 break-words text-xl font-black text-white">
            {app.size_label || "N/A"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t.appSize}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-4">
          <Smartphone size={19} className="text-cyan-400" />
          <p className="mt-3 break-words text-xl font-black text-white">
            {app.min_android || "N/A"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t.androidVersion}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-4">
          <Sparkles size={19} className="text-amber-400" />
          <p className="mt-3 break-words text-xl font-black text-white">
            {app.version || "1.0.0"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t.latestVersion}
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          {/* ABOUT */}
          <section aria-labelledby="about-heading">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-blue-500" />

              <h2
                id="about-heading"
                className="text-xl font-black text-white"
              >
                {isGame ? t.aboutGame : t.aboutApp}
              </h2>
            </div>

            <p className="mt-5 whitespace-pre-line break-words text-sm leading-8 text-slate-400 sm:text-base">
              {app.description || t.noDescription}
            </p>
          </section>

          {/* SCREENSHOTS */}
          <section
            className="mt-12"
            aria-labelledby="screenshots-heading"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-violet-500" />

                <h2
                  id="screenshots-heading"
                  className="text-xl font-black text-white"
                >
                  {t.screenshots}
                </h2>
              </div>

              {app.screenshots?.length > 0 && (
                <span className="text-xs text-slate-500">
                  {app.screenshots.length} {t.images}
                </span>
              )}
            </div>

            <ScreenshotGallery
              name={app.name}
              screenshots={app.screenshots || []}
            />
          </section>
        </div>

        {/* INFORMATION SIDEBAR */}
        <aside className="h-fit rounded-3xl border border-white/10 bg-[#101827] p-5 sm:p-6 lg:sticky lg:top-24">
          <h3 className="text-lg font-black text-white">
            {isGame ? t.gameInfo : t.appInfo}
          </h3>

          <div className="mt-6 grid gap-5">
            {infoItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-500/10">
                  <Icon size={17} className="text-blue-400" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    {label}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-slate-200">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* INSTALLATION GUIDE */}
          <div className="mt-7 rounded-2xl border border-blue-400/10 bg-blue-400/5 p-4">
            <div className="flex items-center gap-2 text-blue-300">
              <ShieldCheck size={17} />
              <span className="text-xs font-bold">
                {t.installationGuide}
              </span>
            </div>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.installationText}
            </p>
          </div>
        </aside>
      </div>

      {/* RELATED APPS */}
      {relatedApps.length > 0 && (
        <section className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.25em] text-blue-400">
                {t.discoverMore}
              </p>

              <h2 className="mt-2 text-2xl font-black text-white">
                {t.youMayLike}
              </h2>
            </div>

            <Link
              href={sectionLink}
              className="flex shrink-0 items-center gap-1 text-xs font-bold text-blue-400 transition hover:text-blue-300"
            >
              {t.viewAll}
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {relatedApps.map((item) => (
              <Link
                key={item.id}
                href={`/app/${encodeURIComponent(item.slug)}`}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-[#101827] p-4 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#14213a]"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20">
                  {item.icon_url ? (
                    <img
                      src={item.icon_url}
                      alt={`${item.name} icon`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center">
                      {item.kind === "game" ? (
                        <Gamepad2 size={28} className="text-blue-300" />
                      ) : (
                        <Smartphone size={28} className="text-blue-300" />
                      )}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-white transition group-hover:text-blue-300">
                    {item.name}
                  </h3>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {item.category || t.uncategorized} ·{" "}
                    {item.developer || t.unknown}
                  </p>

                  <p className="mt-2 text-[10px] text-slate-400">
                    {item.size_label || t.sizeNotSpecified}
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-600 transition group-hover:text-blue-400"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* APK SAFETY NOTICE */}
      <div className="mt-12 flex items-start gap-3 rounded-2xl border border-amber-400/10 bg-amber-400/5 p-5">
        <ShieldCheck
          size={20}
          className="mt-0.5 shrink-0 text-amber-300"
        />

        <div>
          <p className="text-xs font-bold text-amber-200">
            {t.securityNotice}
          </p>

          <p className="mt-2 text-xs leading-6 text-amber-100/60">
            {t.securityText}
          </p>
        </div>
      </div>

      {/* BACK BUTTON */}
      <div className="mt-8">
        <Link
          href={sectionLink}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          {t.backTo} {isGame ? t.games : t.apps}
        </Link>
      </div>
    </main>
  );
}
