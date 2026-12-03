import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, toINR } from '../utils/formatPrice';
import Button from './Button';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const wishlisted = isWishlisted(product.id);
  const inrPrice = toINR(product.price);
  const outOfStock = product.stock === 0;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col">
      <div className="relative mb-3">
        <Link
          to={`/product/${product.id}`}
          className="block w-full aspect-square rounded-xl bg-slate-100 overflow-hidden"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center border shadow-xs transition-all duration-200 cursor-pointer ${
            wishlisted
              ? 'bg-rose-50 border-rose-200 text-rose-500'
              : 'bg-white/90 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {product.discountPercentage > 0 && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-lg bg-emerald-500 text-white text-[11px] font-bold shadow-xs">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 truncate">
          {product.category?.replace(/-/g, ' ')}
        </span>
        <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 shrink-0">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{Number(product.rating || 0).toFixed(1)}</span>
        </div>
      </div>

      <Link
        to={`/product/${product.id}`}
        className="text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors line-clamp-2 mb-3 min-h-[2.5rem]"
      >
        {product.title}
      </Link>

      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-base font-bold text-slate-900">
          {formatPrice(inrPrice)}
        </span>

        <Button
          size="sm"
          disabled={outOfStock}
          onClick={() => addToCart(product, 1)}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>{outOfStock ? 'Out of stock' : 'Add to cart'}</span>
        </Button>
      </div>
    </article>
  );
}
