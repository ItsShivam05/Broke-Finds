import { forwardRef } from 'react';
import { Bookmark, Search, X } from 'lucide-react';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onResetHome: () => void;
}

export const TopBar = forwardRef<HTMLInputElement, TopBarProps>(function TopBar(
  { searchQuery, onSearchChange, savedCount, onOpenSaved, onResetHome },
  searchInputRef
) {
  return (
    <header className="sticky top-0 z-30 border-b border-linen bg-canvas/95">
      <div className="mx-auto flex max-w-6xl items-center gap-2.5 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        {/* Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="shrink-0 text-left text-lg font-bold tracking-tight transition-opacity duration-150 hover:opacity-80 sm:text-xl"
          aria-label="BrokeFinds home"
        >
          <span className="text-ink">Broke</span>
          <span className="text-sage">Finds</span>
        </button>

        {/* Search Input */}
        <div className="relative flex-1 sm:ml-auto sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone sm:h-4 sm:w-4"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search finds or #code (e.g. #04)..."
            aria-label="Search finds or product code"
            className="h-9 w-full rounded-full border border-linen bg-surface pl-8 pr-8 text-xs text-ink placeholder:text-stone/80 transition-colors duration-150 focus:border-sage focus:outline-none sm:h-9.5 sm:pl-9 sm:pr-14 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-stone transition-colors duration-150 hover:bg-sand hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-linen bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-stone sm:inline-block"
            >
              /
            </kbd>
          )}
        </div>

        {/* Saved / Bookmark Drawer Trigger */}
        <button
          type="button"
          onClick={onOpenSaved}
          aria-label={`Open saved finds (${savedCount} saved)`}
          className="relative flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-linen bg-surface px-3 text-xs font-medium text-ink transition-colors duration-150 hover:border-sage/40 hover:bg-sand/60 sm:px-3.5"
        >
          <Bookmark
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
              savedCount > 0 ? 'fill-sage text-sage' : 'text-ink'
            }`}
          />
          <span className="hidden sm:inline">Saved</span>
          {savedCount > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-sage px-1 font-mono text-[10px] font-medium text-white">
              {savedCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
});
