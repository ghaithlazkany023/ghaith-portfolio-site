/**
 * صفحة تواصل — نسخ مرجعي من alealamimt.netlify.app (انظر ideas.md)
 * مع معلومات تواصل Ghaith Lazkani
 */
import Layout from "@/components/Layout";
import {
  WHATSAPP_LINK,
  WHATSAPP_DISPLAY,
  EMAIL,
  WEBSITE,
} from "@/lib/servicesData";

export default function Contact() {
  return (
    <Layout>
      <section style={{ background: "linear-gradient(135deg, #0e2a47 0%, #144a6b 60%, #0a1f33 100%)" }}>
        <div className="container py-14 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">تواصل معنا</h1>
          <p className="text-gray-300 max-w-xl mx-auto">
            نحن متاحون على الواتساب لتلبية طلباتك واستفساراتك على مدار الساعة.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container max-w-2xl mx-auto">
          <div className="grid grid-cols-1 gap-5" dir="rtl">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl text-white" style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}>
                💬
              </span>
              <div>
                <div className="font-bold text-[#0e2a47]">واتساب</div>
                <div className="text-gray-500 text-sm mt-1" dir="ltr">{WHATSAPP_DISPLAY}</div>
              </div>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl text-white" style={{ background: "linear-gradient(135deg, #1e6fd9, #16498c)" }}>
                ✉️
              </span>
              <div>
                <div className="font-bold text-[#0e2a47]">البريد الإلكتروني</div>
                <div className="text-gray-500 text-sm mt-1" dir="ltr">{EMAIL}</div>
              </div>
            </a>

            <a
              href={`https://${WEBSITE}`}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl text-white" style={{ background: "linear-gradient(135deg, #c9a13b, #8f6f1f)" }}>
                🌐
              </span>
              <div>
                <div className="font-bold text-[#0e2a47]">الموقع الإلكتروني</div>
                <div className="text-gray-500 text-sm mt-1" dir="ltr">{WEBSITE}</div>
              </div>
            </a>
          </div>

          <p className="text-center text-gray-500 mt-8" dir="rtl">
            اطلب خدمتك بسهولة وسنرد عليك مباشرة على الواتساب.
          </p>
          <div className="text-center mt-5">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block px-8 py-3 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#1fb457] transition-colors"
            >
              💬 تواصل عبر الواتساب
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
