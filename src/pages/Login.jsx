import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: 'admin@cars24.com',
    password: 'admin123',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.email === 'admin@cars24.com' &&
      formData.password === 'admin123'
    ) {
      localStorage.setItem('cars24-role', 'admin');
      localStorage.setItem('cars24-user', JSON.stringify({ email: formData.email, role: 'admin' }));
      navigate('/admin/dashboard');
      return;
    }

    setError('Invalid admin credentials. Use admin@cars24.com / admin123');
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-cyan-950 to-blue-950 p-8 shadow-2xl text-white">
        <div className="rounded-[1.75rem] bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Welcome back</p>
          <h1 className="mt-3 text-3xl font-bold">Sign in to Cars24</h1>
          <p className="mt-3 text-cyan-200">Use admin credentials to access the dashboard.</p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email address"
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
          {error && <p className="text-sm text-red-300">{error}</p>}
          <button className="w-full rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Login
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-cyan-200">
          <a href="/register" className="font-semibold text-white">Create account</a>
          <a href="/contact" className="font-semibold text-white">Need help?</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
