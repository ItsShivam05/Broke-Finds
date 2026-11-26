import { ArrowUpRight, Bookmark } from 'lucide-react';
import type { Product } from '../types/product';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onQuickView,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-linen bg-surface transition-colors duration-150 hover:border-stone/40">
      {/* Image + Floating Code & Bookmark */}
      <div className="relative">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="block w-full cursor-pointer text-left focus-visible:outline-offset-[-2px]"
          aria-label={`Quick view ${product.title}`}
        >
          <ProductImage
            src={product.image}
            alt={product.title}
            code={product.code}
            category={product.category}
            imgClassName="group-hover:scale-[1.03]"
          />
        </button>

        {/* Top-left monospace #code pill */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border border-linen bg-surface/95 px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
          #{product.code}
        </span>

        {/* Top-right bookmark toggle */}
        <button
          type="button"
          onClick={() => onToggleSave(product.id)}
          aria-label={
            isSaved
              ? `Remove ${product.title} from saved finds`
              : `Save ${product.title} to shortlist`
          }
          aria-pressed={isSaved}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-linen bg-surface/95 text-ink transition-colors duration-150 hover:border-sage/50 hover:bg-sand"
        >
          <Bookmark
            className={`h-3.5 w-3.5 transition-colors duration-150 ${
              isSaved ? 'fill-sage text-sage' : 'text-stone'
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-[0.08em] text-stone uppercase">
            {product.store}
          </span>
          <span className="font-mono text-[10px] text-stone sm:text-[11px]">
            {product.budgetLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1.5 text-left focus-visible:rounded"
        >
          <h2 className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink transition-colors duration-150 group-hover:text-sage sm:text-sm">
            {product.title}
          </h2>
        </button>

        <p className="mt-1 line-clamp-1 text-[11px] leading-relaxed text-stone sm:text-xs">
          {product.verdict}
        </p>

        {/* Bottom CTA */}
        <div className="mt-auto pt-3">
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex w-full items-center justify-center gap-1 rounded-xl bg-sage px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-sage-hover sm:text-[13px]"
          >
            <span>Check Price</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
