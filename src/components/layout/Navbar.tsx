"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#", label: "خانه" },
  { href: "#products", label: "محصولات" },
  { href: "#about", label: "درباره ما" },
  { href: "#contact", label: "تماس" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => setIsMobileOpen(false);

  return (
    <header
      role="banner"
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-dark/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20"
        aria-label="ناوبری اصلی"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="سولار انرژی - صفحه اصلی"
        >
          <span
            className="material-symbols-outlined text-solar-400 text-3xl group-hover:rotate-12 transition-transform duration-300"
            aria-hidden="true"
          >
            wb_sunny
          </span>
          <span className="text-xl font-bold text-white tracking-wide">
            سولار انرژی
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-solar-500 hover:bg-solar-400 text-brand-dark font-bold text-sm transition-all duration-200 shadow-lg shadow-solar-500/25 hover:shadow-solar-400/30 hover:-translate-y-0.5"
          >
            <span
              className="material-symbols-outlined text-lg leading-none"
              aria-hidden="true"
            >
              call
            </span>
            تماس
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            aria-label={isMobileOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            <span
              className="material-symbols-outlined text-2xl"
              aria-hidden="true"
            >
              {isMobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul
          className="flex flex-col gap-1 px-4 pb-4 bg-brand-dark/98 border-b border-white/10"
          role="list"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMobile}
                className="block px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="#contact"
              onClick={closeMobile}
              className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-solar-500 hover:bg-solar-400 text-brand-dark font-bold text-sm transition-all"
            >
              <span
                className="material-symbols-outlined text-lg leading-none"
                aria-hidden="true"
              >
                call
              </span>
              تماس با ما
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
