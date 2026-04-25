import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-solar-400 text-2xl"
            aria-hidden="true"
          >
            wb_sunny
          </span>
          <span className="text-slate-400 text-sm">
            © ۱۴۰۳ سولار انرژی. تمامی حقوق محفوظ است.
          </span>
        </div>

        {/* Links */}
        <nav aria-label="لینک‌های پاورقی">
          <ul className="flex items-center gap-6" role="list">
            <li>
              <Link
                href="#"
                className="text-slate-400 hover:text-solar-400 text-sm transition-colors duration-200"
              >
                قوانین و مقررات
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-slate-400 hover:text-solar-400 text-sm transition-colors duration-200"
              >
                حریم خصوصی
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
