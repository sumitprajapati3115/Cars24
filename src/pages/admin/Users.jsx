import { Users, UserPlus, ShieldCheck, MessageCircle } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const UsersPage = () => {
  const panels = [
    { title: 'New signups', value: '320', icon: UserPlus, accent: 'from-cyan-500 to-blue-500' },
    { title: 'Active users', value: '8.4k', icon: Users, accent: 'from-emerald-500 to-lime-500' },
    { title: 'Support flags', value: '12', icon: MessageCircle, accent: 'from-violet-500 to-fuchsia-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-emerald-600 to-lime-600 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-lime-100">User insights</p>
              <h1 className="mt-3 text-4xl font-black">People management</h1>
              <p className="mt-3 text-slate-100">View platform membership, action alerts, and account support flows from one secure dashboard.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Review users
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {panels.map((panel) => {
            const Icon = panel.icon;
            return (
              <div key={panel.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${panel.accent} text-white`}>
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-400">{panel.title}</p>
                <p className="mt-3 text-3xl font-black text-slate-900">{panel.value}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Support queue</h2>
          <p className="mt-4 text-slate-500">Keep track of pending user requests and resolve platform access issues quickly.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { heading: 'Pending reviews', value: '18' },
              { heading: 'Messages waiting', value: '24' },
            ].map((item) => (
              <div key={item.heading} className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{item.heading}</p>
                <p className="mt-2 text-2xl font-black text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UsersPage;
