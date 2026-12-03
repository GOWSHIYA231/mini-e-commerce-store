import { CheckCircle2, Package, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function OrderSuccess() {
  const location = useLocation();
  const { orders } = useCart();
  const order = location.state?.order || orders[0] || null;

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          Order placed successfully!
        </h1>
        <p className="text-sm sm:text-base text-slate-500 mb-6">
          Thank you for shopping with ShopMini. Your order has been confirmed.
        </p>

        {order && (
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-7 text-left space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Order ID</span>
              <span className="font-bold text-slate-900">{order.orderId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Items</span>
              <span className="font-semibold text-slate-900">
                {order.items.reduce((sum, item) => sum + item.qty, 0)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="font-semibold text-slate-700">Total Paid</span>
              <span className="text-base font-bold text-slate-900">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/orders" className="w-full sm:w-auto">
            <Button variant="secondary" className="w-full">
              <Package className="w-4 h-4" />
              <span>View My Orders</span>
            </Button>
          </Link>
          <Link to="/" className="w-full sm:w-auto">
            <Button className="w-full">
              <ShoppingBag className="w-4 h-4" />
              <span>Continue shopping</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
