export type StoreApp = {
  id: string;
  slug: string;
  name: string;
  kind: "game" | "app";
  category: string;
  developer: string;
  version: string;
  size_label: string;
  min_android: string;
  description: string;
  icon_url: string | null;
  screenshots: string[];
  apk_path: string | null;
  downloads: number;
  featured: boolean;
  published: boolean;
  created_at: string;
};

export const demoApps: StoreApp[] = [
  { id:"demo-1", slug:"last-chance", name:"Last Chance", kind:"game", category:"Action", developer:"Khabar Studio", version:"1.1.0", size_label:"86 MB", min_android:"Android 8.0+", description:"اختبر مهاراتك في النجاة في لعبة مليئة بالتحديات والقرارات السريعة. هذه بطاقة تجريبية لتوضيح شكل المتجر.", icon_url:null, screenshots:[], apk_path:null, downloads:1280, featured:true, published:true, created_at:"2026-12-10" },
  { id:"demo-2", slug:"focus-notes", name:"Focus Notes", kind:"app", category:"Productivity", developer:"Khabar Studio", version:"1.0.2", size_label:"18 MB", min_android:"Android 7.0+", description:"تطبيق بسيط لتنظيم الملاحظات والمهام اليومية. هذه بيانات عرض تجريبية وليست تطبيقًا قابلًا للتحميل.", icon_url:null, screenshots:[], apk_path:null, downloads:940, featured:true, published:true, created_at:"2026-12-08" },
  { id:"demo-3", slug:"neon-racer", name:"Neon Racer", kind:"game", category:"Racing", developer:"Khabar Studio", version:"0.9.4", size_label:"112 MB", min_android:"Android 9.0+", description:"تجربة سباق سريعة بأجواء مستقبلية. استبدل هذه البيانات بتطبيقاتك الحقيقية من لوحة التحكم.", icon_url:null, screenshots:[], apk_path:null, downloads:720, featured:false, published:true, created_at:"2026-12-06" },
  { id:"demo-4", slug:"smart-tools", name:"Smart Tools", kind:"app", category:"Tools", developer:"Khabar Studio", version:"2.0.0", size_label:"24 MB", min_android:"Android 8.0+", description:"مجموعة أدوات يومية في واجهة واحدة. بطاقة توضيحية تجريبية.", icon_url:null, screenshots:[], apk_path:null, downloads:510, featured:false, published:true, created_at:"2026-12-04" }
];
