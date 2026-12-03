import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import QuantityPicker from './QuantityPicker';

export default function CartItem({ item, onUpdateQty, onRemove, onCloseDrawer }) {
  return (
    <div className="flex gap-3.5 p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs">
      <Link
        to={`/product/${item.id}`}
        onClick={onCloseDrawer}
        className="w-20 h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center"
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-contain p-1.5"
        />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/product/${item.id}`}
            onClick={onCloseDrawer}
            className="text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors line-clamp-2"
          >
            {item.title}
          </Link>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.title} from cart`}
            className="text-slate-400 hover:text-rose-500 p-1 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm font-bold text-slate-900 mt-1">
          {formatPrice(item.price)}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <QuantityPicker
            size="sm"
            value={item.qty}
            min={1}
            max={item.stock || 99}
            onChange={(nextQty) => onUpdateQty(item.id, nextQty)}
          />
          <span className="text-xs font-semibold text-slate-500">
            {formatPrice(item.price * item.qty)}
          </span>
        </div>
      </div>
    </div>
  );
}
