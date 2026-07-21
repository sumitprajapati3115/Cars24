const SearchBar = () => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <input
        type="text"
        placeholder="Search cars, brands, locations..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none ring-0"
      />
    </div>
  );
};

export default SearchBar;
