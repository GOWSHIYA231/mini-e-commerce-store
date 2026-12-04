import { ChevronDown, ChevronUp, Package } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';

export default function OrderCard({ order }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);
  const formattedDate = new Date(order.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="w-full p-5 flex flex-wrap items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm sm:text-base font-bold text-slate-900">
              {order.orderId}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {formattedDate} &bull; {itemCount}{' '}
              {itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <span className="text-base sm:text-lg font-bold text-slate-900">
            {formatPrice(order.total)}
          </span>
          <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 space-y-3">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Link
                  to={`/product/${item.id}`}
                  className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-contain p-1"
                  />
                </Link>
                <div className="min-w-0">
                  <Link
                    to={`/product/${item.id}`}
                    className="text-sm font-semibold text-slate-900 hover:text-slate-600 truncate block"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {formatPrice(item.price)} &times; {item.qty}
                  </p>
                </div>
              </div>

              <span className="text-sm font-bold text-slate-900 shrink-0">
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
