import { Building2, Users, MapPin } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Dealers = () => {
  const summary = [
    { title: 'Active dealers', value: '216', icon: Building2, accent: 'from-violet-500 to-fuchsia-500' },
    { title: 'Verified partners', value: '142', icon: Users, accent: 'from-emerald-500 to-lime-500' },
    { title: 'New regions', value: '8', icon: MapPin, accent: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-violet-600 to-fuchsia-600 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">Dealer network</p>
              <h1 className="mt-3 text-4xl font-black">Partner performance</h1>
              <p className="mt-3 text-slate-100">Monitor dealer growth, onboarding status, and marketplace coverage across regions.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Add dealer
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {summary.map((card) => {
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

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Dealer spotlight</h2>
          <div className="mt-6 space-y-4">
            {[
              { name: 'City Motors', status: 'Top rated' },
              { name: 'Prime Autos', status: 'Fast onboarding' },
              { name: 'Value Wheels', status: 'Highest conversion' },
            ].map((dealer) => (
              <div key={dealer.name} className="rounded-[1.75rem] bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{dealer.name}</p>
                <p className="mt-1 text-sm text-slate-500">{dealer.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dealers;
