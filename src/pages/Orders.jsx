import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import OrderCard from '../components/OrderCard';
import { useCart } from '../context/CartContext';

export default function Orders() {
  const { orders } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          My Orders
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <Package className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            No orders yet
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            When you place an order, it will appear here so you can review your items.
          </p>
          <Link to="/">
            <Button>Start shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.orderId} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
