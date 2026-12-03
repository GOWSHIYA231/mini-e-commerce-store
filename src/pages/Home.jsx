import { AlertCircle, PackageSearch, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getCategories,
  getProducts,
  getProductsByCategory,
  searchProducts,
} from '../api/products';
import Button from '../components/Button';
import CategoryChips from '../components/CategoryChips';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import SortDropdown from '../components/SortDropdown';

const PAGE_SIZE = 12;

export default function Home({ searchQuery, onClearSearch }) {
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');

  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery.trim());

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let ignore = false;
    async function loadCategories() {
      setCategoriesLoading(true);
      try {
        const list = await getCategories();
        if (!ignore) {
          setCategories(list);
        }
      } catch {
        // Categories are non-fatal; user can still browse all products
      } finally {
        if (!ignore) {
          setCategoriesLoading(false);
        }
      }
    }
    loadCategories();
    return () => {
      ignore = true;
    };
  }, []);

  const fetchInitialProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let data;
      if (debouncedQuery) {
        data = await searchProducts(debouncedQuery);
      } else if (selectedCategory !== 'all') {
        data = await getProductsByCategory(selectedCategory);
      } else {
        data = await getProducts(PAGE_SIZE, 0);
      }
      setProducts(Array.isArray(data?.products) ? data.products : []);
      setTotal(Number(data?.total) || 0);
    } catch (err) {
      setError(err?.message || 'Unable to load products right now.');
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, selectedCategory]);

  useEffect(() => {
    fetchInitialProducts();
  }, [fetchInitialProducts]);

  const handleSelectCategory = (slug) => {
    if (searchQuery) {
      onClearSearch();
    }
    setSelectedCategory(slug);
  };

  const handleLoadMore = async () => {
    if (loadingMore || debouncedQuery || selectedCategory !== 'all') return;
    setLoadingMore(true);
    setError('');
    try {
      const data = await getProducts(PAGE_SIZE, products.length);
      const nextItems = Array.isArray(data?.products) ? data.products : [];
      setProducts((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));
        const uniqueNext = nextItems.filter((p) => !existingIds.has(p.id));
        return [...prev, ...uniqueNext];
      });
      setTotal(Number(data?.total) || total);
    } catch (err) {
      setError(err?.message || 'Could not load more products.');
    } finally {
      setLoadingMore(false);
    }
  };

  const sortedProducts = useMemo(() => {
    const list = [...products];
    if (sortBy === 'price-asc') {
      return list.sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return list.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating-desc') {
      return list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, sortBy]);

  const canLoadMore =
    !debouncedQuery &&
    selectedCategory === 'all' &&
    products.length < total;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {debouncedQuery
                ? `Search results for "${debouncedQuery}"`
                : selectedCategory === 'all'
                  ? 'Explore Products'
                  : categories.find((c) => c.slug === selectedCategory)?.name ||
                    selectedCategory.replace(/-/g, ' ')}
            </h1>
            {!loading && !error && (
              <p className="text-sm text-slate-500 mt-1">
                Showing {sortedProducts.length}
                {total > sortedProducts.length ? ` of ${total}` : ''} products
              </p>
            )}
          </div>

          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>

        <CategoryChips
          categories={categories}
          selectedCategory={debouncedQuery ? 'all' : selectedCategory}
          onSelectCategory={handleSelectCategory}
          loading={categoriesLoading}
        />
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            Something went wrong
          </h2>
          <p className="text-sm text-slate-500 mb-5">{error}</p>
          <Button onClick={fetchInitialProducts}>
            <RefreshCw className="w-4 h-4" />
            <span>Try again</span>
          </Button>
        </div>
      )}

      {/* Empty Search / No Products */}
      {!loading && !error && sortedProducts.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <PackageSearch className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            No products found
          </h2>
          <p className="text-sm text-slate-500 mb-5">
            {debouncedQuery
              ? `We couldn't find any products matching "${debouncedQuery}".`
              : 'No products are available in this category right now.'}
          </p>
          {debouncedQuery ? (
            <Button variant="secondary" onClick={onClearSearch}>
              Clear search
            </Button>
          ) : (
            <Button
              variant="secondary"
              onClick={() => setSelectedCategory('all')}
            >
              View all products
            </Button>
          )}
        </div>
      )}

      {/* Product Grid */}
      {!loading && !error && sortedProducts.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {canLoadMore && (
            <div className="mt-10 flex justify-center">
              <Button
                variant="secondary"
                size="lg"
                disabled={loadingMore}
                onClick={handleLoadMore}
              >
                {loadingMore ? 'Loading more...' : 'Load more'}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
