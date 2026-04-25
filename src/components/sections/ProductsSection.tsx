"use client";

import { useState } from "react";
import ProductCard from "@/components/ui/ProductCard";
import Pagination from "@/components/ui/Pagination";
import { PRODUCTS } from "@/utils/products";

const ITEMS_PER_PAGE = 6;
const TOTAL_PAGES = 8; // matches original "1 2 3 ... 8"

export default function ProductsSection() {
  const [currentPage, setCurrentPage] = useState(1);

  // For this demo, page 1 shows our 6 real products;
  // other pages would fetch from API in production.
  const visibleProducts =
    currentPage === 1 ? PRODUCTS : PRODUCTS.slice(0, ITEMS_PER_PAGE);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-24 px-4 relative"
    >
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-px bg-liner-to-r from-transparent via-solar-500/40 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-sm font-medium mb-4">
            <span className="material-symbols-outlined text-base leading-none" aria-hidden="true">
              inventory_2
            </span>
            محصولات برتر
          </div>
          <h2
            id="products-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
          >
            تکنولوژی‌های روز دنیا{" "}
            <span className="text-transparent bg-clip-text bg-liner-to-l from-solar-300 to-solar-500">
              در دستان شما
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            از پنل‌های خانگی تا نیروگاه‌های صنعتی، راه‌حل کامل انرژی خورشیدی
          </p>
        </header>

        {/* Product grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="لیست محصولات"
        >
          {visibleProducts.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={TOTAL_PAGES}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}
