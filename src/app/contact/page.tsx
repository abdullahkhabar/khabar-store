
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const emailUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=khabarstore@gmail.com";

export default function Contact() {
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const topics = [
    {
      symbol: "💬",
      title: ar ? "الدعم العام" : "General Support",
      description: ar
        ? "الأسئلة أو طلب المساعدة في استخدام خبر ستور."
        : "Questions or help using Khabar Store.",
    },
    {
      symbol: "📥",
      title: ar ? "مشكلات التنزيل" : "Download Issues",
      description: ar
        ? "الإبلاغ عن مشكلات تنزيل أحد التطبيقات."
        : "Report problems downloading an application.",
    },
    {
      symbol: "©",
      title: ar ? "طلبات حقوق النشر" : "Copyright Requests",
      description: ar
        ? "مطالبات الملكية وطلبات إزالة المحتوى."
        : "Ownership claims and content removal requests.",
    },
    {
      symbol: "💡",
      title: ar ? "الاقتراحات" : "Suggestions",
      description: ar
        ? "شارك أفكارك للمساعدة في تحسين المتجر."
        : "Share ideas to help improve the store.",
    },
  ];

  return (
    <div
      className="container-shell py-16 md:py-24"
      dir={ar ? "rtl" : "ltr"}
    >
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-indigo-950 p-8 md:p-14">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative max-w-3xl">
          <div className="mb-6 inline-flex rounded-2xl bg-indigo-500/15 p-4 text-3xl">
            ✉️
          </div>

          <p className="text-sm font-bold uppercase tracking-widest text-indigo-400">
            {ar ? "نحن هنا لمساعدتك" : "WE ARE HERE TO HELP"}
          </p>

          <h1 className="mt-4 text-4xl font-black text-white md:text-5xl">
            {ar ? "تواصل معنا" : "Get in Touch"}
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-slate-300">
            {ar
              ? "هل لديك سؤال أو واجهت مشكلة أو ترغب في التعاون معنا؟ يسعدنا التواصل معك."
              : "Have a question, found a problem, or want to work with us? We would love to hear from you."}
          </p>
        </div>
      </section>

      {/* Topics */}
      <section className="mt-14">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-white">
            {ar ? "كيف يمكننا مساعدتك؟" : "How Can We Help?"}
          </h2>

          <p className="mt-2 text-slate-400">
            {ar
              ? "اختر الموضوع الذي يصف استفسارك بشكل أفضل."
              : "Choose the topic that best describes your inquiry."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
                {topic.symbol}
              </div>

              <h3 className="text-lg font-bold text-white">
                {topic.title}
              </h3>

              <p className="mt-2 leading-7 text-slate-400">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Options */}
      <section className="mt-14 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
            ✉️
          </div>

          <h2 className="text-2xl font-black text-white">
            {ar ? "الدعم عبر البريد الإلكتروني" : "Email Support"}
          </h2>

          <p className="mt-4 leading-8 text-slate-400">
            {ar
              ? "للحصول على الدعم أو الإبلاغ عن مشكلات حقوق النشر أو الاستفسارات التجارية، يمكنك التواصل مع فريق خبر ستور."
              : "For support, copyright concerns, and business inquiries, contact the Khabar Store team."}
          </p>

          <a
            href={emailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 break-all font-bold text-indigo-400 transition hover:text-indigo-300"
          >
            khabarstore@gmail.com
            <span>↗</span>
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
            ©
          </div>

          <h2 className="text-2xl font-black text-white">
            {ar ? "حقوق النشر والبلاغات" : "Copyright & Reports"}
          </h2>

          <p className="mt-4 leading-8 text-slate-400">
            {ar
              ? "إذا كنت مطورًا أو صاحب حقوق ولديك اعتراض بخصوص تطبيق مدرج على منصتنا، يُرجى التواصل معنا وإرفاق رابط التطبيق وتفاصيل إثبات الملكية."
              : "If you are a developer or rights holder and have a concern about an application listed on our platform, please contact us with the application link and relevant ownership details."}
          </p>

          <a
            href={`${emailUrl}&su=${encodeURIComponent(
              ar ? "طلب متعلق بحقوق النشر" : "Copyright Request"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-bold text-indigo-400 transition hover:text-indigo-300"
          >
            {ar ? "إرسال طلب حقوق النشر" : "Submit a Copyright Request"}
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* Thank You */}
      <section className="mt-14 rounded-3xl border border-indigo-400/20 bg-indigo-500/[0.06] p-8 text-center md:p-12">
        <h2 className="text-2xl font-black text-white md:text-3xl">
          {ar ? "شكرًا لتواصلك معنا" : "Thank You for Reaching Out"}
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-8 text-slate-400">
          {ar
            ? "تساعدنا ملاحظاتك واقتراحاتك في جعل خبر ستور مكانًا أفضل لاكتشاف ألعاب وتطبيقات أندرويد."
            : "Your feedback helps us make Khabar Store a better place to discover Android games and applications."}
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-bold text-white transition hover:bg-indigo-400"
        >
          {ar ? "العودة للرئيسية" : "Back to Home"}
          <span>{ar ? "→" : "←"}</span>
        </Link>
      </section>
    </div>
  );
}
