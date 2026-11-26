import { useEffect, useMemo, useRef, useState } from 'react';
import { SearchX } from 'lucide-react';
import rawProducts from './data/products.json';
import type {
  BudgetFilter,
  CollectionId,
  Product,
  SortOption,
} from './types/product';
import { TopBar } from './components/TopBar';
import { EditorialHeader } from './components/EditorialHeader';
import { CollectionsStrip } from './components/CollectionsStrip';
import { FilterBar, type CategoryFilter } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';
import { SavedDrawer } from './components/SavedDrawer';
import { Footer } from './components/Footer';

const PRODUCTS = rawProducts as Product[];
const STORAGE_KEY = 'brokefinds_saved_ids';

const VALID_CATEGORIES: CategoryFilter[] = [
  'All',
  'Hostel',
  'Fashion',
  'Tech & Study',
  'Grooming',
];
const VALID_BUDGETS: BudgetFilter[] = ['all', '499', '999', '1999'];
const VALID_COLLECTIONS: CollectionId[] = [
  'hostel-starter',
  'desk-glow-up',
  'fits-under-799',
];
const VALID_SORTS: SortOption[] = ['featured', 'lowest-budget', 'newest'];

function parseUrlState() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q') ?? '';
  const rawCat = params.get('cat') as CategoryFilter | null;
  const rawBudget = params.get('budget') as BudgetFilter | null;
  const rawCol = params.get('col') as CollectionId | null;
  const rawSort = params.get('sort') as SortOption | null;

  return {
    q,
    cat: rawCat && VALID_CATEGORIES.includes(rawCat) ? rawCat : 'All',
    budget: rawBudget && VALID_BUDGETS.includes(rawBudget) ? rawBudget : 'all',
    col: rawCol && VALID_COLLECTIONS.includes(rawCol) ? rawCol : null,
    sort: rawSort && VALID_SORTS.includes(rawSort) ? rawSort : 'featured',
  };
}

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function App() {
  const initial = useMemo(() => parseUrlState(), []);

  const [searchQuery, setSearchQuery] = useState(initial.q);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(
    initial.cat
  );
  const [selectedBudget, setSelectedBudget] = useState<BudgetFilter>(
    initial.budget
  );
  const [activeCollection, setActiveCollection] =
    useState<CollectionId | null>(initial.col);
  const [sortBy, setSortBy] = useState<SortOption>(initial.sort);

  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedIds());
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Persist bookmarks
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  // Sync filters to URL query params
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCategory !== 'All') params.set('cat', selectedCategory);
    if (selectedBudget !== 'all') params.set('budget', selectedBudget);
    if (activeCollection) params.set('col', activeCollection);
    if (sortBy !== 'featured') params.set('sort', sortBy);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [searchQuery, selectedCategory, selectedBudget, activeCollection, sortBy]);

  // Keyboard shortcuts: '/' focuses search, 'Escape' closes modals/drawers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (quickViewProduct) {
          setQuickViewProduct(null);
          return;
        }
        if (isSavedDrawerOpen) {
          setIsSavedDrawerOpen(false);
          return;
        }
        if (document.activeElement === searchInputRef.current) {
          searchInputRef.current?.blur();
        }
        return;
      }

      if (e.key === '/' && !quickViewProduct && !isSavedDrawerOpen) {
        const target = e.target as HTMLElement | null;
        const isTyping =
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable);
        if (!isTyping) {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quickViewProduct, isSavedDrawerOpen]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBudget('all');
    setActiveCollection(null);
    setSortBy('featured');
  };

  const handleToggleCollection = (id: CollectionId) => {
    setActiveCollection((prev) => (prev === id ? null : id));
  };

  const filteredProducts = useMemo(() => {
    const rawQ = searchQuery.trim().toLowerCase();
    const codeQ = rawQ.startsWith('#') ? rawQ.slice(1) : rawQ;

    const list = PRODUCTS.filter((product) => {
      if (
        selectedCategory !== 'All' &&
        product.category !== selectedCategory
      ) {
        return false;
      }

      if (selectedBudget !== 'all') {
        const maxAllowed = Number(selectedBudget);
        if (product.budgetMax > maxAllowed) return false;
      }

      if (
        activeCollection &&
        !product.collections.includes(activeCollection)
      ) {
        return false;
      }

      if (rawQ) {
        const matchesCode =
          codeQ.length > 0 &&
          (product.code.toLowerCase() === codeQ ||
            product.code.toLowerCase().includes(codeQ));
        const matchesText =
          product.title.toLowerCase().includes(rawQ) ||
          product.verdict.toLowerCase().includes(rawQ) ||
          product.store.toLowerCase().includes(rawQ) ||
          product.category.toLowerCase().includes(rawQ);
        if (!matchesCode && !matchesText) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'lowest-budget') {
        if (a.budgetMax !== b.budgetMax) return a.budgetMax - b.budgetMax;
        return a.featuredOrder - b.featuredOrder;
      }
      if (sortBy === 'newest') {
        return b.addedOrder - a.addedOrder;
      }
      return a.featuredOrder - b.featuredOrder;
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedBudget,
    activeCollection,
    sortBy,
  ]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => savedIds.includes(p.id)),
    [savedIds]
  );

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <TopBar
        ref={searchInputRef}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onResetHome={resetAllFilters}
      />

      <main className="flex-1">
        <EditorialHeader />

        <CollectionsStrip
          activeCollection={activeCollection}
          onSelectCollection={handleToggleCollection}
        />

        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedBudget={selectedBudget}
          onSelectBudget={setSelectedBudget}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredProducts.length}
        />

        {/* Product Grid or Empty State */}
        <section
          aria-label="Product catalog"
          className="mx-auto max-w-6xl px-3.5 sm:px-6"
        >
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={savedIds.includes(product.id)}
                  onToggleSave={toggleSave}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-linen bg-surface px-4 py-14 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-linen bg-canvas">
                <SearchX className="h-5 w-5 text-stone" />
              </div>
              <h2 className="mt-3 text-base font-semibold text-ink">
                No finds match those filters
              </h2>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-stone">
                Try clearing your search or switching back to all budgets and
                categories.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 rounded-xl bg-sage px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-sage-hover"
              >
                Reset all filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        isSaved={
          quickViewProduct ? savedIds.includes(quickViewProduct.id) : false
        }
        onToggleSave={toggleSave}
        onClose={() => setQuickViewProduct(null)}
      />

      <SavedDrawer
        isOpen={isSavedDrawerOpen}
        savedProducts={savedProducts}
        onClose={() => setIsSavedDrawerOpen(false)}
        onRemove={toggleSave}
        onClearAll={() => setSavedIds([])}
        onQuickView={setQuickViewProduct}
      />
    </div>
  );
}

export default App;
