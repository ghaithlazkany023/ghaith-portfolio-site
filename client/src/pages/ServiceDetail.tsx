/**
 * صفحة تفاصيل الخدمة — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * رأس متدرج بلون الخدمة + محتوى Markdown (وصف، فوائد، ميزات) + أزرار طلب
 */
import { useParams, Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Streamdown } from "streamdown";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES, WHATSAPP_NUMBER } from "@/lib/servicesData";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <Layout>
        <div className="container py-24 text-center">
          <h1 className="text-2xl font-bold text-[#0e2a47] mb-4">الخدمة غير موجودة</h1>
          <Link href="/services" className="text-[#c9a13b] font-bold">
            العودة إلى الخدمات
          </Link>
        </div>
      </Layout>
    );
  }

  const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `مرحباً، أرغب بطلب خدمة: ${service.title}`
  )}`;
  const related = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  ).slice(0, 4);

  return (
    <Layout>
      {/* رأس الخدمة */}
      <section style={{ background: service.gradient }}>
        <div className="container py-14 text-center">
          <span className="inline-flex w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm items-center justify-center text-3xl text-white font-bold mb-4">
            {service.icon}
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-snug max-w-3xl mx-auto">
            {service.title}
          </h1>
          <p className="text-white/85 mt-3 max-w-2xl mx-auto">{service.shortDesc}</p>
        </div>
      </section>

      {/* المحتوى */}
      <section className="py-12">
        <div className="container max-w-3xl mx-auto">
          <Link
            href={`/services?cat=${encodeURIComponent(service.category)}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#0e2a47] hover:text-[#c9a13b] mb-6"
          >
            <ArrowRight size={16} /> العودة إلى {service.category}
          </Link>

          <article
            className="bg-white rounded-2xl shadow-md p-6 md:p-10 prose prose-slate max-w-none
              prose-headings:text-[#0e2a47] prose-headings:font-extrabold
              prose-h2:text-xl md:prose-h2:text-2xl prose-h2:border-r-4 prose-h2:border-[#c9a13b] prose-h2:pr-3
              prose-li:marker:text-[#c9a13b] prose-p:leading-relaxed"
            dir="rtl"
          >
            <Streamdown>{service.detailsMd}</Streamdown>
          </article>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href={orderLink}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold hover:bg-[#dcb44a] transition-colors"
            >
              اطلب الخدمة الآن
            </a>
            <a
              href={orderLink}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#1fb457] transition-colors"
            >
              💬 استفسر عبر الواتساب
            </a>
          </div>
        </div>
      </section>

      {/* خدمات ذات صلة */}
      {related.length > 0 && (
        <section className="pb-14">
          <div className="container">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#0e2a47] text-center mb-8">
              خدمات ذات صلة
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
