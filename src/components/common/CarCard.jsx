const CarCard = ({ car }) => {
  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    // A generic fallback car image
    e.currentTarget.src = 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80';
  };

  return (
    <div className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br ${car.accent} p-6 shadow-lg shadow-slate-200/70 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40`}>
      <div className="absolute -right-10 top-10 h-32 w-32 rounded-full bg-white/30 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm">{car.badge}</span>
        <span className="text-sm font-semibold text-slate-900">Verified</span>
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl bg-white/70 shadow-inner shadow-white/40">
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          decoding="async"
          className="h-40 w-full object-cover object-center"
          onError={handleImageError}
        />
      </div>
      <h3 className="relative mt-5 text-xl font-semibold text-slate-950">{car.name}</h3>
      <p className="relative mt-2 text-sm text-slate-700">{car.type}</p>
      <div className="relative mt-6 flex items-center justify-between">
        <span className="text-lg font-semibold text-slate-950">{car.price}</span>
        <button className="rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm font-medium text-slate-900 transition group-hover:bg-white">View</button>
      </div>
    </div>
  );
};

export default CarCard;