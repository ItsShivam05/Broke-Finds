import type { CollectionId } from '../types/product';

export interface CollectionMeta {
  id: CollectionId;
  label: string;
  subtitle: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'hostel-starter',
    label: 'Hostel Starter Kit',
    subtitle: 'Day-one room essentials',
  },
  {
    id: 'desk-glow-up',
    label: 'Desk Glow-Up',
    subtitle: 'Late-night study setup',
  },
  {
    id: 'fits-under-799',
    label: 'Fits Under ₹799',
    subtitle: 'Campus-ready staples',
  },
];

interface CollectionsStripProps {
  activeCollection: CollectionId | null;
  onSelectCollection: (id: CollectionId) => void;
}

export function CollectionsStrip({
  activeCollection,
  onSelectCollection,
}: CollectionsStripProps) {
  return (
    <section
      aria-label="Curated collections"
      className="mx-auto max-w-6xl px-3.5 pb-2.5 sm:px-6 sm:pb-3.5"
    >
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
        {COLLECTIONS.map((col) => {
          const isActive = activeCollection === col.id;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectCollection(col.id)}
              aria-pressed={isActive}
              className={`group flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-left transition-colors duration-150 sm:px-3.5 sm:py-2 ${
                isActive
                  ? 'border-sage bg-sage text-white'
                  : 'border-linen bg-surface text-ink hover:border-sage/40 hover:bg-sand/50'
              }`}
            >
              <span className="text-xs font-semibold tracking-tight sm:text-[13px]">
                {col.label}
              </span>
              <span
                className={`hidden text-[11px] sm:inline ${
                  isActive ? 'text-white/80' : 'text-stone'
                }`}
              >
                · {col.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
