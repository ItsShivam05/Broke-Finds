import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Check, Link2, X } from 'lucide-react';
import type { Product } from '../types/product';
import { ProductImage } from './ProductImage';

interface QuickViewModalProps {
  product: Product | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function QuickViewModal({
  product,
  isSaved,
  onToggleSave,
  onClose,
}: QuickViewModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [product?.id]);

  if (!product) return null;

  const handleCopyReelLink = async () => {
    const shareUrl = `${window.location.origin}/?q=${product.code}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl border border-linen bg-surface sm:max-w-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-linen bg-surface text-ink transition-colors duration-150 hover:bg-sand"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid sm:grid-cols-2">
          {/* Image */}
          <div className="relative bg-image-bg">
            <ProductImage
              src={product.image}
              alt={product.title}
              code={product.code}
              category={product.category}
              className="aspect-square sm:h-full"
            />
            <span className="absolute left-3 top-3 rounded-full border border-linen bg-surface/95 px-2.5 py-0.5 font-mono text-xs font-medium text-ink">
              #{product.code}
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col p-4 sm:p-5">
            <div className="flex items-center gap-2 pr-8">
              <span className="rounded-md bg-sand px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-ink uppercase">
                {product.store}
              </span>
              <span className="text-xs text-stone">{product.category}</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-2.5 text-base font-semibold leading-snug text-ink sm:text-lg"
            >
              {product.title}
            </h2>

            <p className="mt-1.5 font-mono text-xs font-medium text-sage">
              {product.budgetLabel}
            </p>

            <div className="mt-3 rounded-xl border border-linen bg-canvas p-3">
              <p className="text-[11px] font-semibold tracking-wide text-stone uppercase">
                Honest Student Verdict
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink sm:text-[13px]">
                {product.reviewNote}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-col gap-2 sm:mt-auto sm:pt-4">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-sage px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-sage-hover"
              >
                <span>Check Latest Price</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyReelLink}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-linen bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:bg-sand"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage" />
                      <span className="text-sage">Copied /?q={product.code}</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5 text-stone" />
                      <span>Copy Reel Link</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(product.id)}
                  aria-pressed={isSaved}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-linen bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:bg-sand"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      isSaved ? 'fill-sage text-sage' : 'text-stone'
                    }`}
                  />
                  <span>{isSaved ? 'Saved' : 'Save Find'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
