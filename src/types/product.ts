export type ProductCategory = 'Hostel' | 'Fashion' | 'Tech & Study' | 'Grooming';

export type StoreName = 'AMAZON' | 'MYNTRA' | 'FLIPKART' | 'AJIO';

export type CollectionId = 'hostel-starter' | 'desk-glow-up' | 'fits-under-799';

export type BudgetFilter = 'all' | '499' | '999' | '1999';

export type SortOption = 'featured' | 'lowest-budget' | 'newest';

export interface Product {
  id: string;
  code: string; // e.g. "01"
  title: string;
  category: ProductCategory;
  store: StoreName;
  budgetLabel: string; // e.g. "Under ₹799"
  budgetMax: number; // numeric upper bound for filtering/sorting
  verdict: string; // 1-line honest student verdict
  reviewNote: string; // fuller honest note for quick-view modal
  image: string;
  affiliateUrl: string;
  collections: CollectionId[];
  featuredOrder: number;
  addedOrder: number;
}
