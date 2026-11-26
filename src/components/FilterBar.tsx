import { ChevronDown } from 'lucide-react';
import type { BudgetFilter, ProductCategory, SortOption } from '../types/product';

export type CategoryFilter = 'All' | ProductCategory;

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Hostel',
  'Fashion',
  'Tech & Study',
  'Grooming',
];

const BUDGETS: { value: BudgetFilter; label: string }[] = [
  { value: 'all', label: 'All Budgets' },
  { value: '499', label: 'Under ₹499' },
  { value: '999', label: 'Under ₹999' },
  { value: '1999', label: 'Under ₹1,999' },
];

interface FilterBarProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  selectedBudget: BudgetFilter;
  onSelectBudget: (budget: BudgetFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  resultCount: number;
}

export function FilterBar({
  selectedCategory,
  onSelectCategory,
  selectedBudget,
  onSelectBudget,
  sortBy,
  onSortChange,
  resultCount,
}: FilterBarProps) {
  return (
    <section
      aria-label="Filter and sort products"
      className="mx-auto max-w-6xl px-3.5 pb-3.5 sm:px-6 sm:pb-5"
    >
      <div className="flex flex-col gap-2 border-y border-linen py-2.5 sm:gap-2.5 sm:py-3">
        {/* Row 1: Category Pills */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-ink text-white'
                    : 'bg-sand text-ink hover:bg-linen/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Row 2: Budget Pills + Count & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto">
            {BUDGETS.map((budget) => {
              const isActive = selectedBudget === budget.value;
              return (
                <button
                  key={budget.value}
                  type="button"
                  onClick={() => onSelectBudget(budget.value)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 ${
                    isActive
                      ? 'border-sage bg-sage/10 font-medium text-sage'
                      : 'border-linen bg-surface text-stone hover:border-stone/40 hover:text-ink'
                  }`}
                >
                  {budget.label}
                </button>
              );
            })}
          </div>

          <div className="ml-auto flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-stone">
              {resultCount} {resultCount === 1 ? 'find' : 'finds'}
            </span>

            <div className="relative">
              <label htmlFor="sort-select" className="sr-only">
                Sort finds
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-7 appearance-none rounded-lg border border-linen bg-surface pl-2.5 pr-7 text-xs font-medium text-ink transition-colors duration-150 hover:border-stone/40 focus:border-sage focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="lowest-budget">Lowest Budget</option>
                <option value="newest">Newest</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
