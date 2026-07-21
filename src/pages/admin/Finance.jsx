import { DollarSign, CreditCard, TrendingUp, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Finance = () => {
  const metrics = [
    { title: 'Revenue', value: '₹9.6 Cr', icon: DollarSign, accent: 'from-rose-500 to-pink-500' },
    { title: 'Credit approvals', value: '128', icon: CreditCard, accent: 'from-emerald-500 to-lime-500' },
    { title: 'Growth rate', value: '+12.6%', icon: TrendingUp, accent: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-rose-600 to-pink-600 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-200">Finance center</p>
              <h1 className="mt-3 text-4xl font-black">Financial overview</h1>
              <p className="mt-3 text-slate-100">Track revenue, loan approval flow, and buyer finance activity from one centralized dashboard.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Review loans
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${metric.accent} text-white`}>
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-400">{metric.title}</p>
                <p className="mt-3 text-3xl font-black text-slate-900">{metric.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-black text-slate-900">Loan pipeline</h2>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Applications pending', value: '42' },
                { label: 'Approved today', value: '18' },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.75rem] bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-black text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
            <h2 className="text-xl font-black">Risk review</h2>
            <p className="mt-4 text-slate-300">Loan approvals are healthy, but keep an eye on new credit checks and document reviews.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Verified cases</p>
                <p className="mt-3 text-2xl font-black">86%</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">High priority</p>
                <p className="mt-3 text-2xl font-black">6</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Finance;
