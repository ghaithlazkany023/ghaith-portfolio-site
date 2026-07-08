/**
 * الصفحة الرئيسية — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * hero كحلي متدرج + 5 أقسام خدمات + قسم "خدماتنا" (6 مزايا) + CTA "جاهز للانطلاق؟"
 */
import { Link } from "wouter";
import Layout, { SectionTitle } from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES, CATEGORIES, WHATSAPP_LINK } from "@/lib/servicesData";

const FEATURES = [
  { icon: "⚙️", title: "خبرة تقنية", desc: "فريق محترف مع خبرة واسعة لتنفيذ مشاريعك بأعلى جودة." },
  { icon: "⏱", title: "سرعة في التنفيذ", desc: "ننجز خدماتك بأسرع وقت ممكن دون المساومة على الجودة." },
  { icon: "🛡", title: "ضمان حقيقي", desc: "خدماتنا مضمونة وتلتزم بأعلى معايير الاحترافية والثقة." },
  { icon: "💲", title: "أسعار تنافسية", desc: "أسعار مدروسة تناسب مختلف الميزانيات بلا مفاجآت." },
  { icon: "🎧", title: "دعم مباشر", desc: "دعم فني متواصل عبر الواتساب طوال الأسبوع." },
  { icon: "🔧", title: "تكامل شامل", desc: "حلول متكاملة من التوثيق إلى التسويق والبرمجة." },
];

export default function Home() {
  return (
    <Layout>
      {/* قسم البطل */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0e2a47 0%, #144a6b 55%, #0a1f33 100%)" }}>
        <div className="container py-20 md:py-28 text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-3">
            نجاحك الرقمي يبدأ من
            <span className="block text-[#c9a13b] mt-2">مؤسسة غيث</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-base md:text-lg leading-relaxed mt-5">
            وجهتك الاحترافية لخدمات التوثيق الرسمي، البرامج التسويقية، تصميم وبرمجة المواقع
            والمتاجر والتطبيقات، ونشر الإعلانات الفعّالة.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              href="/services"
              className="px-7 py-3 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold hover:bg-[#dcb44a] transition-colors"
            >
              تصفح الخدمات
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-lg border-2 border-white/70 text-white font-bold hover:bg-white/10 transition-colors"
            >
              أطلب الآن
            </a>
          </div>
        </div>
      </section>

      {/* أقسام الخدمات الخمسة */}
      {CATEGORIES.map((cat) => (
        <section key={cat} className="py-14" id={cat}>
          <div className="container">
            <SectionTitle>{cat}</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.filter((s) => s.category === cat).map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* خدماتنا / المزايا */}
      <section className="py-14 bg-white">
        <div className="container">
          <SectionTitle>خدماتنا</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="text-center px-4">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-[#0e2a47] text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg, #0e2a47 0%, #144a6b 60%, #0a1f33 100%)" }}>
        <div className="container py-16 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4">جاهز للانطلاق؟</h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            ابدأ معنا اليوم ودعنا نساعدك على تحقيق نجاح حقيقي يليق بطموحك.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold hover:bg-[#dcb44a] transition-colors"
            >
              أطلب الآن
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#1fb457] transition-colors"
            >
              💬 تواصل عبر الواتساب
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
