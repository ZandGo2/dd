import Link from "next/link";

const CONTACT_ITEMS = [
  {
    icon: "phone_in_talk",
    title: "تماس مستقیم",
    value: "۰۲۱-۸۸۸۸-۹۹۹۹",
    sub: "شنبه تا پنجشنبه ۸ الی ۲۰",
  },
  {
    icon: "support_agent",
    title: "پشتیبانی ۲۴/۷",
    value: "24/7 Support Line",
    sub: "همیشه آماده پاسخگویی هستیم",
  },
  {
    icon: "location_on",
    title: "دفتر مرکزی",
    value: "تهران، خیابان ولیعصر",
    sub: "ساختمان سولار انرژی",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 px-4 relative"
    >
      {/* Glow */}
      <div
        className="absolute inset-0 bg-liner-to-b from-transparent via-solar-500/3 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-sm font-medium mb-4">
            <span
              className="material-symbols-outlined text-base leading-none"
              aria-hidden="true"
            >
              chat_bubble
            </span>
            تماس با ما
          </div>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
          >
            مشاوره رایگان و تخصصی
          </h2>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            با کارشناسان ما تماس بگیرید تا بهترین راهکار را برای شما طراحی کنند.
          </p>
        </header>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {CONTACT_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-brand-navy border border-white/10 hover:border-solar-500/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-solar-500/15 flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-solar-400 text-3xl"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-1">{item.title}</p>
                <p className="text-white font-bold text-base">{item.value}</p>
                <p className="text-slate-500 text-xs mt-1">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <Link
            href="tel:02188889999"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-liner-to-l from-solar-600 to-solar-400 text-brand-dark font-extrabold text-lg shadow-2xl shadow-solar-500/30 hover:shadow-solar-400/40 hover:-translate-y-1 transition-all duration-200"
            aria-label="تماس با شماره ۰۲۱-۸۸۸۸-۹۹۹۹"
          >
            <span
              className="material-symbols-outlined text-2xl leading-none"
              aria-hidden="true"
            >
              phone_in_talk
            </span>
            ۰۲۱-۸۸۸۸-۹۹۹۹
          </Link>
        </div>
      </div>
    </section>
  );
}
