import { AlertCircle, Heart, RefreshCw, ShoppingCart, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProductById } from '../api/products';
import Button from '../components/Button';
import SkeletonCard from '../components/SkeletonCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, toINR } from '../utils/formatPrice';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchWishlistProducts = useCallback(async () => {
    if (wishlist.length === 0) {
      setProducts([]);
      setLoading(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const results = await Promise.all(
        wishlist.map((id) => getProductById(id))
      );
      setProducts(results);
    } catch (err) {
      setError(err?.message || 'Could not load saved items.');
    } finally {
      setLoading(false);
    }
  }, [wishlist]);

  useEffect(() => {
    fetchWishlistProducts();
  }, [fetchWishlistProducts]);

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    toggleWishlist(product.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Wishlist
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {wishlist.length} {wishlist.length === 1 ? 'saved item' : 'saved items'}
        </p>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: Math.min(wishlist.length || 4, 8) }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            Failed to load wishlist
          </h2>
          <p className="text-sm text-slate-500 mb-5">{error}</p>
          <Button onClick={fetchWishlistProducts}>
            <RefreshCw className="w-4 h-4" />
            <span>Try again</span>
          </Button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            Your wishlist is empty
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Save products you love by tapping the heart icon on any item.
          </p>
          <Link to="/">
            <Button>Explore products</Button>
          </Link>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((product) => {
            const outOfStock = product.stock === 0;
            return (
              <article
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="relative mb-3">
                  <Link
                    to={`/product/${product.id}`}
                    className="block w-full aspect-square rounded-xl bg-slate-100 overflow-hidden"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-full object-contain p-3"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/95 border border-slate-200 text-slate-500 hover:text-rose-500 hover:border-rose-200 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  {product.category?.replace(/-/g, ' ')}
                </span>

                <Link
                  to={`/product/${product.id}`}
                  className="text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors line-clamp-2 mb-3 min-h-[2.5rem]"
                >
                  {product.title}
                </Link>

                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-slate-900">
                    {formatPrice(toINR(product.price))}
                  </span>

                  <Button
                    size="sm"
                    disabled={outOfStock}
                    onClick={() => handleMoveToCart(product)}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>{outOfStock ? 'Out of stock' : 'Move to cart'}</span>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
