/**
 * بطاقة خدمة — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * رأس متدرج ملون + أيقونة إيموجي في مربع شفاف + جسم أبيض + زران (اطلب الآن ذهبي / تفاصيل كحلي)
 */
import { Link } from "wouter";
import type { Service } from "@/lib/servicesData";
import { WHATSAPP_NUMBER } from "@/lib/servicesData";

export default function ServiceCard({ service }: { service: Service }) {
  const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `مرحباً، أرغب بطلب خدمة: ${service.title}`
  )}`;

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
      dir="rtl"
    >
      {/* رأس البطاقة المتدرج */}
      <div
        className="p-6 flex flex-col items-center text-center gap-3 min-h-[140px] justify-center"
        style={{ background: service.gradient }}
      >
        <span className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl text-white font-bold">
          {service.icon}
        </span>
        <h3 className="text-white font-bold text-base leading-snug">{service.title}</h3>
      </div>

      {/* جسم البطاقة */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-sm text-gray-500 leading-relaxed flex-1">{service.shortDesc}</p>
        <div className="flex gap-3 mt-5">
          <a
            href={orderLink}
            target="_blank"
            rel="noreferrer"
            className="flex-1 text-center py-2 rounded-lg bg-[#c9a13b] text-[#0e2a47] font-bold text-sm hover:bg-[#b8912f] transition-colors"
          >
            اطلب الآن
          </a>
          <Link
            href={`/service/${service.slug}`}
            className="flex-1 text-center py-2 rounded-lg bg-[#0e2a47] text-white font-bold text-sm hover:bg-[#173d63] transition-colors"
          >
            تفاصيل
          </Link>
        </div>
      </div>
    </div>
  );
}
