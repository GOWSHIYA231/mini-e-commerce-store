import { Minus, Plus } from 'lucide-react';

export default function QuantityPicker({
  value,
  min = 1,
  max = 99,
  onChange,
  size = 'md',
}) {
  const safeMax = Math.max(min, Number(max) || 99);
  const canDecrement = value > min;
  const canIncrement = value < safeMax;

  const buttonSize = size === 'sm' ? 'w-7 h-7' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'w-7 text-xs' : 'w-9 text-sm';

  return (
    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={!canDecrement}
        onClick={() => canDecrement && onChange(value - 1)}
        className={`${buttonSize} flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span
        className={`${textSize} text-center font-semibold text-slate-900 select-none`}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={!canIncrement}
        onClick={() => canIncrement && onChange(value + 1)}
        className={`${buttonSize} flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
