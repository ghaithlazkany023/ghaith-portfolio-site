/**
 * صفحة الخدمات — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * كل الخدمات مع فلترة بالفئة عبر ?cat=
 */
import { useSearch } from "wouter";
import Layout, { SectionTitle } from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES, CATEGORIES } from "@/lib/servicesData";
import { Link } from "wouter";

export default function Services() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const activeCat = params.get("cat");

  const filtered = activeCat ? SERVICES.filter((s) => s.category === activeCat) : SERVICES;

  return (
    <Layout>
      {/* رأس الصفحة */}
      <section style={{ background: "linear-gradient(135deg, #0e2a47 0%, #144a6b 60%, #0a1f33 100%)" }}>
        <div className="container py-14 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">خدماتنا الاحترافية</h1>
          <p className="text-gray-300 max-w-xl mx-auto">
            اكتشف مجموعة واسعة من الخدمات الرقمية المتكاملة التي يقدمها متجر غيث لمساعدتك في تحقيق أهدافك.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          {/* فلترة الفئات */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10" dir="rtl">
            <Link
              href="/services"
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                !activeCat
                  ? "bg-[#c9a13b] text-[#0e2a47]"
                  : "bg-white text-[#0e2a47] border border-gray-200 hover:border-[#c9a13b]"
              }`}
            >
              الكل
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/services?cat=${encodeURIComponent(c)}`}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                  activeCat === c
                    ? "bg-[#c9a13b] text-[#0e2a47]"
                    : "bg-white text-[#0e2a47] border border-gray-200 hover:border-[#c9a13b]"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>

          {activeCat && <SectionTitle>{activeCat}</SectionTitle>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
