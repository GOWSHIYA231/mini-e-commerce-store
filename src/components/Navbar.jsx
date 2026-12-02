import { Heart, Package, Search, ShoppingBag, ShoppingCart, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar({ searchQuery, onSearchChange }) {
  const { cartCount, openCart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const handleInputChange = (e) => {
    const value = e.target.value;
    onSearchChange(value);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleClear = () => {
    onSearchChange('');
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16">
          {/* Left: Store Name */}
          <Link
            to="/"
            onClick={() => onSearchChange('')}
            className="flex items-center gap-2 text-slate-900 hover:opacity-85 transition-opacity shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">ShopMini</span>
          </Link>

          {/* Middle: Search Box (Desktop/Tablet) */}
          <form
            onSubmit={handleSubmit}
            className="hidden sm:flex flex-1 max-w-md relative"
          >
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleInputChange}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full pl-10 pr-9 py-2 text-sm bg-slate-100 border border-transparent rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 rounded-full cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Right: Wishlist, Orders, Cart */}
          <nav className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors text-sm font-medium"
            >
              <Heart className="w-5 h-5" />
              <span className="hidden md:inline">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="min-w-5 h-5 px-1.5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/orders"
              aria-label="My Orders"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors text-sm font-medium"
            >
              <Package className="w-5 h-5" />
              <span className="hidden sm:inline">My Orders</span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors text-sm font-semibold shadow-xs cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1.5 rounded-full bg-emerald-400 text-slate-950 text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Mobile Search Box */}
        <form onSubmit={handleSubmit} className="sm:hidden pb-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full pl-10 pr-9 py-2 text-sm bg-slate-100 border border-transparent rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-2.5 text-slate-400 hover:text-slate-700 p-0.5 rounded-full cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>
    </header>
  );
}
