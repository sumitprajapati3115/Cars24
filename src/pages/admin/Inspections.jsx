import { ShieldCheck, CheckCircle, CalendarCheck, Wrench } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Inspections = () => {
  const inspectionStats = [
    { title: 'Completed', value: '76', icon: CheckCircle, accent: 'from-sky-500 to-cyan-500' },
    { title: 'Scheduled', value: '18', icon: CalendarCheck, accent: 'from-emerald-500 to-lime-500' },
    { title: 'Issues flagged', value: '9', icon: Wrench, accent: 'from-rose-500 to-pink-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-sky-600 to-cyan-600 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Quality control</p>
              <h1 className="mt-3 text-4xl font-black">Inspection command</h1>
              <p className="mt-3 text-slate-100">Review completed checks, manage inspection schedules, and resolve flagged car issues quickly.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Schedule inspection
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {inspectionStats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white`}>
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-400">{item.title}</p>
                <p className="mt-3 text-3xl font-black text-slate-900">{item.value}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">Inspection alerts</h2>
              <p className="mt-2 text-slate-500">Nine vehicles need follow-up service and compliance review in the next 48 hours.</p>
            </div>
            <button className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              View alerts
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {['Brake review', 'Emission check', 'Interior inspection', 'Safety recall'].map((item) => (
              <div key={item} className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{item}</p>
                <p className="mt-1 text-sm text-slate-500">Scheduled for action.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Inspections;
