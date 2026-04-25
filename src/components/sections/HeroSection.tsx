import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20"
    >
      {/* Gradient background layers */}
      <div
        className="absolute inset-0 bg-liner-to-br from-brand-dark via-brand-navy to-brand-dark"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-200 rounded-full bg-solar-500/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-20 right-1/4 w-64 h-64 rounded-full bg-solar-400/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Sun decorative icon */}
      <div
        className="absolute top-16 left-1/2 -translate-x-1/2 opacity-5 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-solar-300 leading-none"
          style={{ fontSize: "28rem" }}
        >
          wb_sunny
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solar-500/15 border border-solar-500/30 text-solar-400 text-sm font-medium mb-8 animate-fade-in-up">
          <span
            className="material-symbols-outlined text-base leading-none"
            aria-hidden="true"
          >
            bolt
          </span>
          پیشرو در انرژی پاک
        </div>

        {/* Main heading */}
        <h1
          id="hero-heading"
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up animation-delay-100"
        >
          آینده‌ای روشن با{" "}
          <span className="text-transparent bg-clip-text bg-liner-to-l from-solar-300 to-solar-500">
            انرژی خورشیدی
          </span>
        </h1>

        {/* Sub-text */}
        <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          ما با ارائه راهکارهای نوین و پنل‌های خورشیدی با راندمان بالا، مسیر
          دسترسی به انرژی پایدار و ارزان را برای خانه‌ها و صنایع هموار می‌کنیم.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-solar-500 hover:bg-solar-400 text-brand-dark font-bold text-base transition-all duration-200 shadow-xl shadow-solar-500/30 hover:shadow-solar-400/40 hover:-translate-y-1"
          >
            <span
              className="material-symbols-outlined text-xl leading-none"
              aria-hidden="true"
            >
              phone_in_talk
            </span>
            مشاوره رایگان
          </Link>
          <Link
            href="#products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-solar-400/50 text-white hover:text-solar-300 font-medium text-base transition-all duration-200 hover:-translate-y-1"
          >
            مشاهده محصولات
            <span
              className="material-symbols-outlined text-xl leading-none"
              aria-hidden="true"
            >
              arrow_back
            </span>
          </Link>
        </div>

        {/* Support line */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up animation-delay-400">
          <ContactBadge
            icon="phone_in_talk"
            label="۰۲۱-۸۸۸۸-۹۹۹۹"
            sub="پشتیبانی ۲۴/۷"
          />
          <div
            className="hidden sm:block w-px h-10 bg-white/10"
            aria-hidden="true"
          />
          <ContactBadge
            icon="support_agent"
            label="24/7 Support"
            sub="همیشه در دسترس"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 animate-bounce"
        aria-hidden="true"
      >
        <span className="text-xs">اسکرول کنید</span>
        <span className="material-symbols-outlined text-lg">
          keyboard_arrow_down
        </span>
      </div>
    </section>
  );
}

function ContactBadge({
  icon,
  label,
  sub,
}: {
  icon: string;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-solar-500/20 flex items-center justify-center">
        <span
          className="material-symbols-outlined text-solar-400 text-xl"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <div className="text-right">
        <p className="text-white font-semibold text-sm">{label}</p>
        <p className="text-slate-400 text-xs">{sub}</p>
      </div>
    </div>
  );
}
