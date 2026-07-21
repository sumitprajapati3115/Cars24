const NotFound = () => {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center bg-slate-950 px-4 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-cyan-950 to-blue-950 p-10 text-center shadow-2xl ring-1 ring-white/10">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Oops!</p>
        <h1 className="mt-3 text-6xl font-black text-white">404</h1>
        <p className="mt-4 text-lg text-cyan-200">The page you're looking for is not available.</p>
        <a
          href="/"
          className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Go to homepage
        </a>
      </div>
    </div>
  );
};

export default NotFound;
