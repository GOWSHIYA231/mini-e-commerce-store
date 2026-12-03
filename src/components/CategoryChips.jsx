export default function CategoryChips({
  categories,
  selectedCategory,
  onSelectCategory,
  loading = false,
}) {
  if (loading && categories.length === 0) {
    return (
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div
            key={idx}
            className="h-9 w-24 rounded-full bg-slate-200 animate-pulse shrink-0"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label="Product categories"
      className="flex items-center gap-2 overflow-x-auto pb-2"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategory === 'all'}
        onClick={() => onSelectCategory('all')}
        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all duration-200 cursor-pointer shrink-0 ${
          selectedCategory === 'all'
            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
        }`}
      >
        All
      </button>

      {categories.map((category) => {
        const isSelected = selectedCategory === category.slug;
        return (
          <button
            key={category.slug}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(category.slug)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all duration-200 cursor-pointer shrink-0 ${
              isSelected
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
