import { ShoppingBag, X } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import Button from './Button';
import CartItem from './CartItem';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    isCartOpen,
    closeCart,
    updateQty,
    removeFromCart,
    placeOrder,
  } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  const deliveryFee = cart.length === 0 ? 0 : subtotal > 999 ? 0 : 49;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    const createdOrder = placeOrder();
    if (createdOrder) {
      navigate('/order-success', {
        state: { order: createdOrder },
      });
    }
  };

  const handleStartShopping = () => {
    closeCart();
    navigate('/');
  };

  return (
    <div
      aria-hidden={!isCartOpen}
      className={`fixed inset-0 z-50 transition-visibility duration-300 ${
        isCartOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}
    >
      {/* Dark Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-50 shadow-2xl border-l border-slate-200 flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-slate-200">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Your Cart</h2>
            {cartCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-slate-400 mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Your cart is empty
            </h3>
            <p className="text-sm text-slate-500 mb-6 max-w-xs">
              Looks like you haven&apos;t added anything to your cart yet.
            </p>
            <Button onClick={handleStartShopping}>Start shopping</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQty={updateQty}
                  onRemove={removeFromCart}
                  onCloseDrawer={closeCart}
                />
              ))}
            </div>

            {/* Summary & Place Order */}
            <div className="bg-white border-t border-slate-200 p-5 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Delivery fee</span>
                  {deliveryFee === 0 ? (
                    <span className="font-semibold text-emerald-600">Free</span>
                  ) : (
                    <span className="font-semibold text-slate-900">
                      {formatPrice(deliveryFee)}
                    </span>
                  )}
                </div>
                {subtotal <= 999 && (
                  <p className="text-xs text-slate-500">
                    Add {formatPrice(1000 - subtotal)} more for free delivery
                  </p>
                )}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-base font-bold text-slate-900">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <Button
                size="lg"
                onClick={handlePlaceOrder}
                className="w-full"
              >
                Place order
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
