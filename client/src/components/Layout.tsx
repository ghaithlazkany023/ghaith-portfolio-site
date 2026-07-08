/**
 * تخطيط الموقع — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * هيدر أبيض ثابت + فوتر كحلي داكن + زر واتساب عائم أخضر
 * الألوان: كحلي #0e2a47 / ذهبي #c9a13b
 */
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  SERVICES,
  CATEGORIES,
  WHATSAPP_LINK,
  WHATSAPP_DISPLAY,
  EMAIL,
  WEBSITE,
} from "@/lib/servicesData";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات" },
  { href: "/about", label: "لماذا نحن" },
  { href: "/contact", label: "تواصل" },
];

export function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-white shadow-md" dir="rtl">
      <div className="container flex items-center justify-between h-16 md:h-[72px]">
        {/* الشعار */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-[#0e2a47] flex items-center justify-center border-2 border-[#c9a13b]">
            <span className="text-[#c9a13b] font-extrabold text-lg md:text-xl">غ</span>
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-[#0e2a47] text-base md:text-lg">مؤسسة غيث</div>
            <div className="text-[10px] md:text-xs text-gray-500">للتسويق والتطوير</div>
          </div>
        </Link>

        {/* روابط سطح المكتب */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-semibold text-sm transition-colors ${
                location === l.href ? "text-[#c9a13b]" : "text-[#0e2a47] hover:text-[#c9a13b]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-block px-5 py-2 rounded-lg border-2 border-[#c9a13b] text-[#0e2a47] font-bold text-sm hover:bg-[#c9a13b] hover:text-white transition-colors"
          >
            أطلب الآن
          </a>
        </div>

        {/* زر القائمة للجوال */}
        <button
          className="md:hidden text-[#0e2a47] p-2"
          onClick={() => setOpen(!open)}
          aria-label="القائمة"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* قائمة الجوال */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="container py-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`font-semibold py-2 ${
                  location === l.href ? "text-[#c9a13b]" : "text-[#0e2a47]"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-center px-5 py-2.5 rounded-lg border-2 border-[#c9a13b] text-[#0e2a47] font-bold"
            >
              أطلب الآن
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/** عنوان قسم مع خطوط زخرفية ذهبية على الجانبين كما في المرجع */
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-10" dir="rtl">
      <span className="h-[3px] w-16 md:w-40 bg-gradient-to-l from-[#c9a13b] to-transparent rounded-full" />
      <h2 className="text-2xl md:text-3xl font-extrabold text-[#0e2a47] whitespace-nowrap">
        {children}
      </h2>
      <span className="h-[3px] w-16 md:w-40 bg-gradient-to-r from-[#c9a13b] to-transparent rounded-full" />
    </div>
  );
}

export function Footer() {
  const featured = SERVICES.slice(0, 6);
  return (
    <footer className="bg-[#0a1f33] text-white" dir="rtl">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* عن المؤسسة */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-lg bg-[#0e2a47] flex items-center justify-center border-2 border-[#c9a13b]">
              <span className="text-[#c9a13b] font-extrabold text-xl">غ</span>
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-white">مؤسسة غيث</div>
              <div className="text-xs text-gray-400">للتسويق والتطوير</div>
            </div>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            مؤسسة غيث للتسويق والتطوير — توثيق Whatsapp و Instagram و Facebook، البرامج
            التسويقية، تصميم وبرمجة المواقع والمتاجر والتطبيقات، ونشر الإعلانات.
          </p>
        </div>

        {/* الأقسام */}
        <div>
          <h3 className="font-bold text-[#c9a13b] mb-4">الأقسام</h3>
          <ul className="space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link
                  href={`/services?cat=${encodeURIComponent(c)}`}
                  className="text-sm text-gray-300 hover:text-[#c9a13b] transition-colors"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* خدمات مختارة */}
        <div>
          <h3 className="font-bold text-[#c9a13b] mb-4">خدمات مختارة</h3>
          <ul className="space-y-2">
            {featured.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/service/${s.slug}`}
                  className="text-sm text-gray-300 hover:text-[#c9a13b] transition-colors block truncate max-w-[280px]"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* تواصل معنا */}
      <div className="border-t border-white/10">
        <div className="container py-6 text-center">
          <h3 className="font-bold text-[#c9a13b] mb-3">تواصل معنا</h3>
          <p className="text-sm text-gray-300 mb-3">نحن متاحون لتلبية طلباتك على الواتساب:</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-gray-200 hover:text-[#c9a13b]">
              📱 {WHATSAPP_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="text-gray-200 hover:text-[#c9a13b]">
              ✉️ {EMAIL}
            </a>
            <a href={`https://${WEBSITE}`} target="_blank" rel="noreferrer" className="text-gray-200 hover:text-[#c9a13b]">
              🌐 {WEBSITE}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © 2026 مؤسسة غيث للتسويق والتطوير. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}

/** زر واتساب عائم أخضر أسفل يسار كما في المرجع */
export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 bg-[#25D366] text-white font-bold text-sm px-5 py-3 rounded-full shadow-lg border-2 border-white hover:scale-105 transition-transform"
      dir="rtl"
    >
      💬 تواصل عبر الواتساب
    </a>
  );
}

/** غلاف الصفحات: هيدر + محتوى + فوتر + زر عائم */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8fb]" dir="rtl">
      <Header />
      <main className="flex-1 pt-16 md:pt-[72px]">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
