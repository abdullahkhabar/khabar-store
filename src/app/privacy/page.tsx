
"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Database,
  Download,
  Cookie,
  ExternalLink,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Privacy() {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const sections = [
    {
      icon: Database,
      title: ar ? "1. المعلومات التي نتعامل معها" : "1. Information We Handle",
      text: ar
        ? "قد يتعامل خبر ستور مع بعض المعلومات التقنية الأساسية اللازمة لتشغيل الموقع. وقد يشمل ذلك معلومات حسابات المشرفين المصرح لهم، وبيانات التطبيقات التي يتم إضافتها من خلال المنصة."
        : "Khabar Store may handle basic technical information required to operate the website. This can include account information for authorized administrators and application information submitted through the platform.",
    },
    {
      icon: Lock,
      title: ar ? "2. كيفية استخدام المعلومات" : "2. How Information Is Used",
      text: ar
        ? "تُستخدم المعلومات لتشغيل المتجر وإدارة التطبيقات المنشورة وتوفير مميزات الموقع والحفاظ على الأمان وتحسين تجربة التصفح."
        : "Information is used to operate the store, manage application listings, provide website features, maintain security, and improve the browsing experience.",
    },
    {
      icon: Download,
      title: ar ? "3. التنزيلات والنشاط" : "3. Downloads and Activity",
      text: ar
        ? "قد يتم تسجيل عمليات التنزيل للحفاظ على إحصائيات التنزيل وتشغيل مميزات التحميل. لا نطلب من الزوار إنشاء حساب لمجرد تصفح التطبيقات والألعاب المتاحة للعامة."
        : "Download activity may be recorded to maintain download statistics and operate download features. We do not ask visitors to create an account just to browse public listings.",
    },
    {
      icon: Cookie,
      title: ar ? "4. ملفات تعريف الارتباط والتخزين" : "4. Cookies and Storage",
      text: ar
        ? "قد تستخدم أنظمة تسجيل الدخول والبنية التقنية للموقع ملفات تعريف الارتباط أو التخزين المحلي في المتصفح لدعم الوظائف الأساسية. ولا ندّعي استخدام ملفات تعريف ارتباط للإعلانات أو التحليلات ما لم تتم إضافة هذه الخدمات والإفصاح عنها."
        : "Our authentication and website infrastructure may use cookies or browser storage to support essential functionality. We do not claim to use advertising or analytics cookies unless these services are added and disclosed.",
    },
    {
      icon: ShieldCheck,
      title: ar ? "5. أمان البيانات" : "5. Data Security",
      text: ar
        ? "نتخذ إجراءات معقولة لحماية المعلومات التي تتعامل معها المنصة. ومع ذلك، لا يمكن لأي خدمة عبر الإنترنت ضمان الأمان المطلق."
        : "We take reasonable measures to protect information handled by the platform. However, no online service can guarantee absolute security.",
    },
    {
      icon: ExternalLink,
      title: ar ? "6. خدمات الجهات الخارجية" : "6. Third-Party Services",
      text: ar
        ? "يستخدم خبر ستور خدمات تقنية خارجية، بما في ذلك Supabase، لتوفير وظائف قواعد البيانات وتسجيل الدخول والتخزين. وقد تتعامل هذه الجهات مع المعلومات وفقًا لسياسات الخصوصية الخاصة بها."
        : "Khabar Store uses third-party infrastructure, including Supabase, for database, authentication, and storage functionality. These providers may process information under their own privacy policies.",
    },
    {
      icon: Database,
      title: ar ? "7. الاحتفاظ بالبيانات" : "7. Data Retention",
      text: ar
        ? "قد نحتفظ بالمعلومات للمدة اللازمة لتشغيل المنصة والاحتفاظ بالسجلات وحماية الأمان أو للوفاء بالمتطلبات القانونية المعمول بها."
        : "Information may be retained for as long as necessary to operate the platform, maintain records, protect security, or meet applicable legal requirements.",
    },
    {
      icon: Lock,
      title: ar ? "8. اختياراتك وحقوقك" : "8. Your Choices and Rights",
      text: ar
        ? "يمكنك التواصل مع إدارة الموقع للاستفسار عن المعلومات الشخصية المرتبطة بك أو طلب تصحيحها أو حذفها متى كان ذلك ممكنًا. وقد نحتاج إلى الاحتفاظ ببعض المعلومات لأسباب تشغيلية أو قانونية مشروعة."
        : "You may contact the website operator to ask about personal information associated with you or request correction or deletion where applicable. Some information may need to be retained for legitimate operational or legal reasons.",
    },
    {
      icon: ShieldCheck,
      title: ar ? "9. خصوصية الأطفال" : "9. Children's Privacy",
      text: ar
        ? "خبر ستور ليس موجهًا بشكل خاص للأطفال، ولا نسعى عن علم إلى جمع معلومات شخصية من الأطفال."
        : "Khabar Store is not specifically directed at children. We do not knowingly seek to collect personal information from children.",
    },
    {
      icon: ExternalLink,
      title: ar ? "10. المواقع الخارجية" : "10. External Websites",
      text: ar
        ? "قد نوفر روابط لمواقع خارجية أو تطبيقات تابعة لجهات أخرى. ولسنا مسؤولين عن محتواها أو مستوى أمانها أو ممارسات الخصوصية الخاصة بها."
        : "Links to external websites or third-party applications may be provided. We are not responsible for their content, security, or privacy practices.",
    },
    {
      icon: ShieldCheck,
      title: ar ? "11. تغييرات سياسة الخصوصية" : "11. Policy Changes",
      text: ar
        ? "قد يتم تحديث هذه السياسة مع تطور خبر ستور. وسيتم نشر أي تغييرات على هذه الصفحة مع تحديث تاريخ المراجعة."
        : "This policy may be updated as Khabar Store develops. Changes will be published on this page with an updated revision date.",
    },
  ];

  return (
    <div
      className="container-shell py-16 md:py-24"
      dir={ar ? "rtl" : "ltr"}
    >
      {/* Hero */}
      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-indigo-950 p-8 md:p-14">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-400">
          <ShieldCheck size={30} />
        </div>

        <p className="text-sm font-bold uppercase tracking-widest text-indigo-400">
          KHABAR STORE
        </p>

        <h1 className="mt-4 text-4xl font-black text-white md:text-5xl">
          {ar ? "سياسة الخصوصية" : "Privacy Policy"}
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-slate-300">
          {ar
            ? "خصوصيتك مهمة بالنسبة لنا. توضح هذه السياسة كيفية التعامل مع المعلومات عند تصفحك واستخدامك لخبر ستور."
            : "Your privacy matters. This policy explains how information is handled when you browse and use Khabar Store."}
        </p>

        <p className="mt-6 text-sm text-slate-400">
          {ar ? "آخر تحديث: 18 ديسمبر 2026" : "Last updated: December 18, 2026"}
        </p>
      </section>

      <div className="mx-auto mt-12 max-w-4xl">
        {/* Introduction */}
        <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold text-white">
            {ar ? "مقدمة" : "Introduction"}
          </h2>

          <p className="mt-3 leading-8 text-slate-400">
            {ar
              ? "خبر ستور منصة مستقلة لاكتشاف ألعاب وتطبيقات أندرويد. توضح هذه السياسة الممارسات العامة للمنصة في التعامل مع المعلومات."
              : "Khabar Store is an independent directory for discovering Android games and applications. This policy describes the general information-handling practices of the platform."}
          </p>
        </section>

        {/* Policy Sections */}
        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-400/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Icon size={21} />
                  </div>

                  <h2 className="text-lg font-bold text-white">
                    {section.title}
                  </h2>
                </div>

                <p className="mt-4 leading-8 text-slate-400">
                  {section.text}
                </p>
              </section>
            );
          })}
        </div>

        {/* Contact */}
        <section className="mt-8 rounded-2xl border border-indigo-400/20 bg-indigo-500/[0.06] p-7">
          <div className="flex items-center gap-3">
            <Mail className="text-indigo-400" size={23} />

            <h2 className="text-xl font-bold text-white">
              {ar ? "تواصل معنا" : "Contact Us"}
            </h2>
          </div>

          <p className="mt-4 leading-8 text-slate-400">
            {ar
              ? "إذا كانت لديك أسئلة أو طلبات متعلقة بالخصوصية، يمكنك التواصل معنا عبر البريد الإلكتروني الرسمي لخبر ستور."
              : "For privacy-related questions or requests, please contact us through the official Khabar Store email address."}
          </p>

          <a
            href="mailto:khabarstore@gmail.com"
            className="mt-4 inline-flex items-center gap-2 font-bold text-indigo-400 transition hover:text-indigo-300"
          >
            khabarstore@gmail.com
            <ExternalLink size={16} />
          </a>
        </section>

        {/* Back Home */}
        <div className="mt-10 text-center">
          <Link
            href="/"
            className="font-bold text-indigo-400 transition hover:text-indigo-300"
          >
            {ar ? "← العودة إلى خبر ستور" : "← Back to Khabar Store"}
          </Link>
        </div>
      </div>
    </div>
  );
}
