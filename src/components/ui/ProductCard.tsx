import type { Product } from "@/utils/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article
      className="group relative flex flex-col gap-4 p-6 rounded-2xl bg-brand-navy border border-white/10 hover:border-solar-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-solar-500/10 cursor-pointer"
      aria-label={`محصول: ${product.title}`}
    >
      {/* Tag badge */}
      {product.tag && (
        <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-solar-500/20 text-solar-400 text-xs font-semibold border border-solar-500/30">
          {product.tag}
        </span>
      )}

      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-liner-to-br from-solar-500/20 to-solar-700/10 flex items-center justify-center border border-solar-500/20 group-hover:border-solar-400/40 transition-colors duration-300">
        <span
          className="material-symbols-outlined text-solar-400 text-3xl group-hover:text-solar-300 transition-colors duration-300"
          aria-hidden="true"
        >
          {product.icon}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h3 className="text-white font-bold text-base leading-snug group-hover:text-solar-100 transition-colors duration-300">
          {product.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
          {product.description}
        </p>
      </div>

      {/* Arrow CTA */}
      <div className="mt-auto flex items-center gap-1 text-solar-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span>بیشتر بدانید</span>
        <span
          className="material-symbols-outlined text-base leading-none"
          aria-hidden="true"
        >
          arrow_back
        </span>
      </div>
    </article>
  );
}
