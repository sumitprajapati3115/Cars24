import { Settings as SettingsIcon, ShieldCheck, SlidersHorizontal, Key } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Settings = () => {
  const options = [
    { title: 'Security', description: 'Manage login and access controls.', icon: ShieldCheck },
    { title: 'Preferences', description: 'Customize dashboard behavior.', icon: SlidersHorizontal },
    { title: 'API keys', description: 'View and revoke integration tokens.', icon: Key },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-slate-900 to-slate-700 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Platform settings</p>
              <h1 className="mt-3 text-4xl font-black">Control preferences</h1>
              <p className="mt-3 text-slate-300">Update system settings, manage permissions, and keep admin access secure.</p>
            </div>
            <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              Review security
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-3">
          {options.map((option) => {
            const Icon = option.icon;
            return (
              <div key={option.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-lg font-bold text-slate-900">{option.title}</p>
                <p className="mt-3 text-sm text-slate-500">{option.description}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Access control</h2>
          <p className="mt-4 text-slate-500">Review recent admin sign-ins and revoke sessions from devices you no longer recognize.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Recent sign-ins</p>
              <p className="mt-2 text-2xl font-black text-slate-900">5</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Active sessions</p>
              <p className="mt-2 text-2xl font-black text-slate-900">2</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
