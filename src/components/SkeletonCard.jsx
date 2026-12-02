export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm animate-pulse flex flex-col gap-3">
      <div className="w-full aspect-square bg-slate-200 rounded-xl" />
      <div className="flex items-center justify-between gap-2 mt-1">
        <div className="h-3 w-20 bg-slate-200 rounded-full" />
        <div className="h-3 w-12 bg-slate-200 rounded-full" />
      </div>
      <div className="h-4 w-4/5 bg-slate-200 rounded-full" />
      <div className="h-4 w-3/5 bg-slate-200 rounded-full" />
      <div className="mt-auto pt-2 flex items-center justify-between gap-3">
        <div className="h-5 w-20 bg-slate-200 rounded-full" />
        <div className="h-9 w-28 bg-slate-200 rounded-xl" />
      </div>
    </div>
  );
}
