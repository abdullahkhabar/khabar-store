
"use client";

import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Download,
  Copyright,
  AlertTriangle,
  Ban,
  Scale,
  Mail,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Terms() {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const sections = [
    {
      icon: FileText,
      title: ar ? "1. الموافقة على الشروط" : "1. Acceptance of Terms",
      text: ar
        ? "باستخدامك خبر ستور أو دخولك إليه، فإنك توافق على شروط الاستخدام هذه. إذا لم توافق عليها، يُرجى التوقف عن استخدام الموقع."
        : "By accessing or using Khabar Store, you agree to these Terms of Use. If you do not agree with these terms, please stop using the website.",
    },
    {
      icon: Copyright,
      title: ar ? "2. ملكية الموقع" : "2. Website Ownership",
      text: ar
        ? "اسم خبر ستور وهويته البصرية وتصميم الموقع والمحتوى الأصلي الخاص به محمية بموجب قوانين الملكية الفكرية المعمول بها. لا يجوز نسخ موادنا الأصلية أو إعادة استخدامها دون إذن."
        : "The Khabar Store name, branding, website design, and original content are protected by applicable intellectual property laws. You may not copy or reuse our original materials without permission.",
    },
    {
      icon: Download,
      title: ar ? "3. التطبيقات والتنزيلات" : "3. Applications and Downloads",
      text: ar
        ? "يوفر خبر ستور صفحات للتطبيقات والألعاب وروابط تنزيلها لأجهزة أندرويد. قد تتغير إمكانية التوفر والتوافق ومعلومات الإصدار وتفاصيل الملفات. يُرجى مراجعة المعلومات المتاحة قبل تنزيل أو تثبيت أي ملف APK."
        : "Khabar Store provides listings and download access for Android games and applications. Availability, compatibility, version information, and file details may change. Always review the information provided before downloading or installing an APK.",
    },
    {
      icon: ShieldCheck,
      title: ar ? "4. أمان التطبيقات ومسؤولية المستخدم" : "4. App Safety and User Responsibility",
      text: ar
        ? "يتحمل المستخدم مسؤولية فحص الملفات التي ينزلها ومراجعة الأذونات المطلوبة والتأكد من ملاءمة التطبيق لجهازه. ننصح بفحص ملفات APK باستخدام برامج أمان موثوقة. ولا نضمن خلو جميع الملفات من الأخطاء أو المخاطر الأمنية."
        : "Users are responsible for checking downloaded files, reviewing requested permissions, and ensuring that an application is suitable for their device. We encourage users to scan APK files with trusted security software. We do not guarantee that every file is free from errors or security risks.",
    },
    {
      icon: Scale,
      title: ar ? "5. حقوق توزيع التطبيقات" : "5. Distribution Rights",
      text: ar
        ? "لا يجوز استضافة التطبيقات أو توزيعها إلا عندما يمتلك مشغل الموقع الحقوق أو التصاريح اللازمة لذلك. ويمكن للمطورين وأصحاب الحقوق التواصل معنا إذا اعتقدوا أن محتوى ما يتم توزيعه دون إذن."
        : "Applications may only be hosted or distributed when the website operator has the necessary rights or authorization to do so. Developers and rights holders can contact us if they believe content is being distributed without permission.",
    },
    {
      icon: Ban,
      title: ar ? "6. الاستخدامات المحظورة" : "6. Prohibited Use",
      text: ar
        ? "يُحظر إساءة استخدام الموقع أو محاولة الوصول غير المصرح به أو رفع ملفات ضارة أو تعطيل تشغيل الموقع أو نشر محتوى غير قانوني أو استخدام المنصة بطريقة تخالف القوانين المعمول بها."
        : "You may not misuse the website, attempt unauthorized access, upload malicious files, interfere with website operations, distribute unlawful content, or use the platform in a way that violates applicable laws.",
    },
    {
      icon: AlertTriangle,
      title: ar ? "7. محتوى الجهات الخارجية" : "7. Third-Party Content",
      text: ar
        ? "قد تتوفر بعض التطبيقات أو الخدمات أو الروابط من جهات خارجية. ويتحكم أصحابها في محتواها وتوفرها وتراخيصها وممارسات الخصوصية الخاصة بها. ولا يتحمل خبر ستور مسؤولية الخدمات المستقلة التابعة لتلك الجهات."
        : "Some applications, services, or links may be provided by third parties. Their content, availability, licenses, and privacy practices are controlled by their respective owners. Khabar Store is not responsible for independent third-party services.",
    },
    {
      icon: ShieldCheck,
      title: ar ? "8. توفر الموقع والتغييرات" : "8. Availability and Changes",
      text: ar
        ? "يجوز لنا تحديث مميزات الموقع أو تعديلها أو تعليقها أو إزالة التطبيقات في أي وقت. ولا نضمن استمرار الوصول دون انقطاع أو توفر أي تطبيق بشكل دائم."
        : "We may update, modify, suspend, or remove website features and listings at any time. We do not guarantee uninterrupted access or permanent availability of any application.",
    },
    {
      icon: FileText,
      title: ar ? "9. حدود المسؤولية" : "9. Limitation of Liability",
      text: ar
        ? "في الحدود التي يسمح بها القانون المعمول به، لا يتحمل خبر ستور المسؤولية عن الأضرار الناتجة عن استخدام الموقع أو تثبيت الملفات التي تم تنزيلها أو عدم توافقها مع الجهاز أو استخدام خدمات الجهات الخارجية."
        : "To the extent permitted by applicable law, Khabar Store is not responsible for damages resulting from the use of the website, installation of downloaded files, device incompatibility, or third-party services.",
    },
    {
      icon: Mail,
      title: ar ? "10. حقوق النشر وطلبات إزالة المحتوى" : "10. Copyright and Takedown Requests",
      text: ar
        ? "إذا كنت مطورًا أو صاحب حقوق وتعتقد أن محتوى على خبر ستور ينتهك حقوقك، يُرجى التواصل معنا مع إرسال رابط التطبيق المعني وإثبات الملكية أو التفويض ووصف واضح لطلبك. سنقوم بمراجعة الطلبات المستوفية للمعلومات."
        : "If you are a developer or rights holder and believe that content on Khabar Store infringes your rights, please contact the website operator with the relevant application link, proof of ownership or authorization, and a description of your request. We will review valid requests.",
    },
    {
      icon: Scale,
      title: ar ? "11. القانون المعمول به" : "11. Applicable Law",
      text: ar
        ? "تخضع هذه الشروط للقوانين واللوائح المعمول بها، ويتم التعامل مع أي نزاعات وفقًا للمتطلبات القانونية ذات الصلة."
        : "These terms are subject to applicable laws and regulations. Any disputes will be handled according to the applicable legal requirements.",
    },
    {
      icon: FileText,
      title: ar ? "12. التعديلات على الشروط" : "12. Changes to These Terms",
      text: ar
        ? "قد نقوم بمراجعة هذه الشروط وتحديثها مع تطور المنصة. وسيتم نشر الشروط المحدثة على هذه الصفحة مع تعديل تاريخ التحديث."
        : "We may revise these terms as the platform develops. Updated terms will be published on this page, together with a revised update date.",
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
          <FileText size={30} />
        </div>

        <p className="text-sm font-bold uppercase tracking-widest text-indigo-400">
          KHABAR STORE
        </p>

        <h1 className="mt-4 text-4xl font-black text-white md:text-5xl">
          {ar ? "شروط الاستخدام" : "Terms of Use"}
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-slate-300">
          {ar
            ? "يُرجى قراءة هذه الشروط بعناية قبل استخدام خبر ستور. توضح هذه الصفحة القواعد والمسؤوليات والأحكام التي تنطبق عند استخدام منصتنا."
            : "Please read these terms carefully before using Khabar Store. They explain the rules, responsibilities, and conditions that apply when accessing our platform."}
        </p>

        <p className="mt-6 text-sm text-slate-400">
          {ar ? "آخر تحديث: 18 ديسمبر 2026" : "Last updated: December 18, 2026"}
        </p>
      </section>

      {/* Introduction */}
      <div className="mx-auto mt-12 max-w-4xl">
        <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold text-white">
            {ar ? "مرحبًا بك في خبر ستور" : "Welcome to Khabar Store"}
          </h2>

          <p className="mt-3 leading-8 text-slate-400">
            {ar
              ? "خبر ستور منصة مستقلة تهدف إلى مساعدة الزوار على اكتشاف ألعاب وتطبيقات أندرويد. تنظم هذه الشروط وصولك إلى الموقع وطريقة استخدامك له."
              : "Khabar Store is an independent directory designed to help visitors discover Android games and applications. These terms govern your access to and use of the website."}
          </p>
        </section>

        {/* Terms Sections */}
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
            <Mail size={23} className="text-indigo-400" />

            <h2 className="text-xl font-bold text-white">
              {ar ? "لديك أسئلة أو طلب قانوني؟" : "Questions or Legal Requests?"}
            </h2>
          </div>

          <p className="mt-4 leading-8 text-slate-400">
            {ar
              ? "للاستفسار عن هذه الشروط أو حقوق النشر أو طلبات إزالة المحتوى، يمكنك التواصل مع إدارة خبر ستور عبر البريد الإلكتروني الرسمي."
              : "For questions about these terms, copyright concerns, or content removal requests, please contact the Khabar Store website operator through the official email address."}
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
