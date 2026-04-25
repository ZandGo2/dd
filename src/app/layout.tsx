import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "سولار انرژی | پیشرو در انرژی پاک",
  description:
    "راهکارهای نوین پنل‌های خورشیدی با راندمان بالا برای خانه‌ها و صنایع. مشاوره رایگان و تخصصی.",
  keywords: ["پنل خورشیدی", "انرژی خورشیدی", "سولار انرژی", "انرژی پاک"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className="scroll-smooth">
      <body className="font-sans bg-brand-dark text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
