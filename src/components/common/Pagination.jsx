const Pagination = () => {
  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      <button className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">Prev</button>
      <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900">1</button>
      <button className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">2</button>
      <button className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">Next</button>
    </div>
  );
};

export default Pagination;
