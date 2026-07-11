/**
 * الصفحة الرئيسية — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * hero كحلي متدرج + 5 أقسام خدمات + قسم "خدماتنا" (6 مزايا) + CTA "جاهز للانطلاق؟"
 */
import { Link } from "wouter";
import Layout, { SectionTitle } from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES, CATEGORIES, PAYMENT_CATEGORY, WHATSAPP_LINK, WHATSAPP_NUMBER } from "@/lib/servicesData";

const FEATURES = [
  { icon: "⚙️", title: "خبرة تقنية", desc: "فريق محترف بخبرة واسعة لتنفيذ مشاريعك بأعلى معايير الجودة." },
  { icon: "⏱", title: "سرعة في التنفيذ", desc: "نحرص على إنجاز طلباتك في وقت قياسي مع دقة متناهية." },
  { icon: "🛡", title: "ضمان وموثوقية", desc: "خدماتنا مبنية على الثقة والالتزام الكامل بأعلى معايير الاحترافية." },
  { icon: "💲", title: "أسعار تنافسية", desc: "نقدم باقات متنوعة بأسعار مدروسة تناسب تطلعاتك وميزانيتك." },
  { icon: "🎧", title: "دعم مباشر", desc: "فريقنا متواجد دائماً لمساعدتك عبر الواتساب على مدار الساعة." },
  { icon: "🔧", title: "حلول متكاملة", desc: "نغطي كافة احتياجاتك الرقمية من التوثيق إلى التسويق والبرمجة." },
];

export default function Home() {
  return (
    <Layout>
      {/* قسم البطل */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0e2a47 0%, #144a6b 55%, #0a1f33 100%)" }}>
        <div className="container py-20 md:py-28 text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-3">
            ارتقِ بحضورك الرقمي مع
            <span className="block text-[#c9a13b] mt-2">متجر غيث</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-base md:text-lg leading-relaxed mt-5">
            شريكك الاستراتيجي لخدمات التوثيق الرسمي، الحلول التقنية المبتكرة، 
            تطوير المواقع والمتاجر الإلكترونية، وإدارة الحملات الإعلانية الناجحة.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              href="/services"
              className="px-7 py-3 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold hover:bg-[#dcb44a] transition-colors"
            >
              تصفح خدماتنا
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-lg border-2 border-white/70 text-white font-bold hover:bg-white/10 transition-colors"
            >
              اطلب الآن
            </a>
          </div>
        </div>
      </section>

      {/* قسم الدفع والاشتراكات — قسم مميز بتصميم بريميوم خاص */}
      <section className="py-16 relative overflow-hidden" id={PAYMENT_CATEGORY} style={{ background: "linear-gradient(160deg, #0a1f33 0%, #0e2a47 50%, #123a5e 100%)" }}>
        {/* زخارف خلفية */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, #c9a13b 0, transparent 40%), radial-gradient(circle at 80% 70%, #c9a13b 0, transparent 35%)" }} />
        <div className="container relative z-10">
          {/* رأس القسم */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#c9a13b]/15 border border-[#c9a13b]/40 text-[#c9a13b] text-xs font-bold tracking-wide mb-4">
              ✨ حلول مالية متكاملة
            </span>
            <div className="flex items-center justify-center gap-4">
              <span className="h-[3px] w-16 md:w-40 bg-gradient-to-l from-[#c9a13b] to-transparent rounded-full" />
              <h2 className="text-2xl md:text-3xl font-extrabold text-white whitespace-nowrap">خدمات الدفع والاشتراكات</h2>
              <span className="h-[3px] w-16 md:w-40 bg-gradient-to-r from-[#c9a13b] to-transparent rounded-full" />
            </div>
            <p className="text-gray-300 max-w-2xl mx-auto mt-4 leading-relaxed">
              نوفر لك بطاقات دفع دولية، دفع الاشتراكات العالمية، وحلول التحويل المالي الرقمي بأعلى معايير الأمان والسرعة.
            </p>
          </div>

          {/* بطاقات الدفع المميزة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.filter((s) => s.category === PAYMENT_CATEGORY).map((s) => {
              const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`مرحباً، أرغب بطلب خدمة: ${s.title}`)}`;
              return (
                <div
                  key={s.slug}
                  className="group relative rounded-2xl p-[1px] transition-transform duration-300 hover:-translate-y-1.5"
                  style={{ background: "linear-gradient(160deg, rgba(201,161,59,0.55), rgba(255,255,255,0.08) 40%, rgba(201,161,59,0.25))" }}
                >
                  <div className="rounded-2xl bg-white/[0.06] backdrop-blur-md p-6 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-4">
                      <span
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl text-white font-bold shadow-lg shrink-0"
                        style={{ background: s.gradient }}
                      >
                        {s.icon}
                      </span>
                      <h3 className="text-white font-bold leading-snug">{s.title}</h3>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed flex-1">{s.shortDesc}</p>
                    <div className="flex gap-3 mt-6">
                      <a
                        href={orderLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 text-center py-2.5 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold text-sm hover:bg-[#dcb44a] transition-colors"
                      >
                        اطلب الآن
                      </a>
                      <Link
                        href={`/service/${s.slug}`}
                        className="flex-1 text-center py-2.5 rounded-lg border border-white/25 text-white font-bold text-sm hover:bg-white/10 transition-colors"
                      >
                        التفاصيل
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* شريط ثقة */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 mt-10 text-sm text-gray-300">
            <span>🔒 معاملات آمنة وموثوقة</span>
            <span>⚡ تنفيذ فوري وسريع</span>
            <span>💬 دعم فني متكامل</span>
          </div>
        </div>
      </section>

      {/* باقي أقسام الخدمات */}
      {CATEGORIES.filter((c) => c !== PAYMENT_CATEGORY).map((cat) => (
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
          <SectionTitle>لماذا تختارنا؟</SectionTitle>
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
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4">هل أنت مستعد للتميز؟</h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            انضم إلى قائمة عملائنا المتميزين اليوم ودعنا نساعدك في بناء حضور رقمي قوي واحترافي.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold hover:bg-[#dcb44a] transition-colors"
            >
              ابدأ الآن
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
