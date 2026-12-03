import { ArrowUpDown } from 'lucide-react';

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="inline-flex items-center gap-2 shrink-0">
      <ArrowUpDown className="w-4 h-4 text-slate-500 hidden sm:block" />
      <label htmlFor="sort-select" className="text-xs font-semibold text-slate-500">
        Sort by
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-sans text-sm font-medium bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-300 cursor-pointer"
      >
        <option value="default">Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>
    </div>
  );
}
