import { Car, Sparkles, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Cars = () => {
  const cards = [
    { title: 'Active listings', value: '1,245', icon: Car, accent: 'from-sky-500 to-cyan-500' },
    { title: 'Pending approvals', value: '32', icon: Sparkles, accent: 'from-emerald-500 to-lime-500' },
    { title: 'Price reviews', value: '14', icon: ShieldCheck, accent: 'from-violet-500 to-fuchsia-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-cyan-500 to-blue-600 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Inventory control</p>
              <h1 className="mt-3 text-4xl font-black">Manage car listings</h1>
              <p className="mt-3 text-slate-100">Monitor active stock, review new submissions, and keep pricing competitive across the marketplace.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Add new car
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} text-white`}>
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-400">{card.title}</p>
                <p className="mt-3 text-3xl font-black text-slate-900">{card.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-black text-slate-900">Recent additions</h2>
            <div className="mt-6 space-y-4">
              {['Honda City 2024', 'Hyundai Creta 2023', 'Toyota Innova Crysta'].map((item) => (
                <div key={item} className="rounded-[1.75rem] bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">{item}</p>
                  <p className="mt-1 text-sm text-slate-500">Live on the marketplace in under 15 minutes.</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
            <h2 className="text-xl font-black">Inventory health</h2>
            <p className="mt-4 text-slate-300">Fresh stock and fast turnover keep buyer engagement high. This week your inventory is tracking well.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Fast moving</p>
                <p className="mt-3 text-2xl font-black">47%</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Needs review</p>
                <p className="mt-3 text-2xl font-black">8</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Cars;
