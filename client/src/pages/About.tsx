/**
 * صفحة لماذا نحن — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 */
import Layout, { SectionTitle } from "@/components/Layout";
import { WHATSAPP_LINK } from "@/lib/servicesData";

const POINTS = [
  { icon: "🎯", title: "خبرة واحترافية", desc: "تعامل دقيق مع جميع سياسات المنصات الكبرى لضمان أفضل النتائج." },
  { icon: "⚡", title: "سرعة في التنفيذ", desc: "نحرص على إنجاز خدماتك بأسرع وقت ممكن مع الحفاظ على الجودة." },
  { icon: "🎧", title: "دعم متواصل", desc: "فريق دعم متاح لمساعدتك والإجابة على استفساراتك عبر الواتساب." },
  { icon: "✅", title: "نتائج مضمونة", desc: "نلتزم بتقديم حلول فعالة وشفافة تلبي تطلعاتك الرقمية." },
];

export default function About() {
  return (
    <Layout>
      <section style={{ background: "linear-gradient(135deg, #0e2a47 0%, #144a6b 60%, #0a1f33 100%)" }}>
        <div className="container py-14 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">لماذا متجر غيث؟</h1>
          <p className="text-[#c9a13b] font-bold text-lg">شريكك الموثوق نحو التميز في عالم الخدمات الرقمية.</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md p-6 md:p-10 text-center" dir="rtl">
            <p className="text-gray-600 leading-loose text-base md:text-lg">
              متجر غيث هو وجهتكم الاحترافية الرائدة لكل ما يخص الحضور الرقمي المتكامل. 
              نتخصص في تقديم خدمات التوثيق الرسمي بالعلامة الزرقاء، وتوفير الحلول التقنية المبتكرة، 
              بالإضافة إلى تطوير المواقع والمتاجر الإلكترونية وإدارة الحملات الإعلانية الفعّالة.
            </p>
            <p className="text-gray-600 leading-loose text-base md:text-lg mt-4">
              نحن هنا لنحول طموحاتكم الرقمية إلى واقع ملموس، من خلال فريق متخصص يرافقكم 
              بكل شغف واحترافية لضمان نمو وتطور أعمالكم في الفضاء الرقمي.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container">
          <SectionTitle>ما يميزنا</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {POINTS.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl shadow-md p-6 text-center" dir="rtl">
                <div className="text-4xl mb-3">{p.icon}</div>
                <h3 className="font-bold text-[#0e2a47] mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block px-8 py-3 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold hover:bg-[#dcb44a] transition-colors"
            >
              تواصل معنا الآن
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
