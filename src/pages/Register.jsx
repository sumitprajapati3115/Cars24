const Register = () => {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-cyan-950 to-blue-950 p-8 shadow-2xl text-white">
        <div className="rounded-[1.75rem] bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Join Cars24</p>
          <h1 className="mt-3 text-3xl font-bold">Create your account</h1>
          <p className="mt-3 text-cyan-200">Get instant access to premium listings, finance offers, and selling tools.</p>
        </div>

        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Full name"
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
          <input
            type="tel"
            placeholder="Phone number"
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
          <input
            type="password"
            placeholder="Create password"
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
          <button className="w-full rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Register now
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-cyan-200">
          Already have an account? <a href="/login" className="font-semibold text-white">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
