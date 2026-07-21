import { BarChart3, Activity, PieChart } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Reports = () => {
  const tiles = [
    { title: 'Traffic', value: '24.8k', icon: Activity, accent: 'from-cyan-500 to-blue-500' },
    { title: 'Sales mix', value: '72% online', icon: PieChart, accent: 'from-emerald-500 to-lime-500' },
    { title: 'Revenue', value: '₹9.6 Cr', icon: BarChart3, accent: 'from-violet-500 to-fuchsia-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-cyan-600 to-blue-700 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Analytics</p>
              <h1 className="mt-3 text-4xl font-black">Reporting center</h1>
              <p className="mt-3 text-slate-200">Explore performance data across listings, conversions, and user behavior in a single view.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Generate report
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <div key={tile.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tile.accent} text-white`}>
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-400">{tile.title}</p>
                <p className="mt-3 text-3xl font-black text-slate-900">{tile.value}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Weekly insights</h2>
          <div className="mt-6 space-y-4">
            {[
              'Conversion rate jumped after new listing pipeline launch.',
              'Dealers engagement rose 14% this week.',
              'Most viewed category: Premium SUVs.',
            ].map((text) => (
              <div key={text} className="rounded-[1.75rem] bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
