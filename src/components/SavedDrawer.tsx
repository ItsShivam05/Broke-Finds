import { ArrowUpRight, Bookmark, Trash2, X } from 'lucide-react';
import type { Product } from '../types/product';
import { ProductImage } from './ProductImage';

interface SavedDrawerProps {
  isOpen: boolean;
  savedProducts: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onQuickView: (product: Product) => void;
}

export function SavedDrawer({
  isOpen,
  savedProducts,
  onClose,
  onRemove,
  onClearAll,
  onQuickView,
}: SavedDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-linen bg-canvas"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-linen bg-surface px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 fill-sage text-sage" />
            <h2
              id="saved-drawer-title"
              className="text-sm font-semibold text-ink sm:text-base"
            >
              Saved Finds ({savedProducts.length})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {savedProducts.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="rounded-lg px-2 py-1 text-xs font-medium text-stone transition-colors duration-150 hover:bg-sand hover:text-ink"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close saved finds drawer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-linen bg-surface text-ink transition-colors duration-150 hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-linen bg-surface">
                <Bookmark className="h-5 w-5 text-stone" />
              </div>
              <p className="mt-3 text-sm font-medium text-ink">
                No saved finds yet
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-stone">
                Tap the bookmark icon on any product to shortlist hostel or
                semester essentials here.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {savedProducts.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-linen bg-surface p-2.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(item);
                    }}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-image-bg"
                    aria-label={`View ${item.title}`}
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.title}
                      code={item.code}
                      category={item.category}
                    />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-medium text-sage">
                          #{item.code} · {item.store}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.title} from saved`}
                          className="rounded p-1 text-stone transition-colors duration-150 hover:bg-sand hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onQuickView(item);
                        }}
                        className="mt-0.5 text-left"
                      >
                        <h3 className="line-clamp-1 text-xs font-semibold text-ink hover:text-sage sm:text-[13px]">
                          {item.title}
                        </h3>
                      </button>
                      <p className="mt-0.5 font-mono text-[11px] text-stone">
                        {item.budgetLabel}
                      </p>
                    </div>

                    <a
                      href={item.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="mt-2 inline-flex w-fit items-center gap-1 rounded-lg bg-sage px-2.5 py-1 text-[11px] font-medium text-white transition-colors duration-150 hover:bg-sage-hover"
                    >
                      <span>Check Price</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
