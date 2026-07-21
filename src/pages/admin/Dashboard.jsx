import React from 'react';
import { 
  BarChart3, Users, Car, DollarSign, ShieldCheck, 
  Clock3, CheckCircle, ArrowUpRight, ArrowDownRight,
  TrendingUp, Activity
} from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';

const stats = [
  { title: 'Total Users', value: '12.4k', icon: Users, change: '+8.2%', color: 'sky' },
  { title: 'Listed Cars', value: '1,820', icon: Car, change: '+4.5%', color: 'orange' },
  { title: 'Monthly Revenue', value: '₹9.6 Cr', icon: DollarSign, change: '+12.6%', color: 'emerald' },
  { title: 'Inspections', value: '76', icon: ShieldCheck, change: '+3.3%', color: 'violet' },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* EXECUTIVE HEADER */}
        <div className="relative rounded-[2.5rem] bg-slate-900 p-10 overflow-hidden text-white shadow-2xl">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className="text-cyan-400 font-bold tracking-[0.2em] uppercase text-xs">Admin Command Center</span>
              <h1 className="text-4xl md:text-5xl font-black mt-2">Welcome back, Admin</h1>
              <p className="text-slate-400 mt-2 max-w-lg">Platform is running smooth. 12 new listings require your immediate attention.</p>
            </div>
            <div className="flex gap-3">
              <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold text-sm hover:bg-cyan-100 transition-all">Download Report</button>
            </div>
          </div>
          {/* Decorative Mesh */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] opacity-20"></div>
        </div>

        {/* STATS GRID */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.title} className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-emerald-500 font-bold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full">
                  <ArrowUpRight size={14} /> {stat.change}
                </span>
              </div>
              <p className="text-slate-500 font-bold text-sm uppercase tracking-wider">{stat.title}</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* ANALYTICS & ACTIVITY */}
        <div className="grid gap-6 xl:grid-cols-3">
          
          {/* Activity Feed (Double Width) */}
          <div className="xl:col-span-2 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <Activity className="text-cyan-600" /> Recent Activity Stream
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-400">0{i}</div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">New car inspection completed for Honda City</p>
                    <p className="text-sm text-slate-500">2 mins ago • Assigned to Jitendra Patel</p>
                  </div>
                  <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase">Completed</span>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Health (Single Width) */}
          <div className="rounded-[2rem] border border-slate-900 bg-slate-900 p-8 text-white">
            <h2 className="text-xl font-black mb-6">Platform Health</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2"><span>System Uptime</span><span className="font-bold">99.97%</span></div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 w-[99%]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-slate-800 text-center">
                  <p className="text-slate-400 text-xs">Pending Verif.</p>
                  <p className="text-2xl font-black mt-1">24</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800 text-center">
                  <p className="text-slate-400 text-xs">Open Tickets</p>
                  <p className="text-2xl font-black mt-1">18</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;