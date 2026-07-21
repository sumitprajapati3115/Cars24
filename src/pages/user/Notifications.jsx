import React, { useState, useMemo } from 'react';
import { 
  Bell, Check, Trash2, Tag, Calendar, 
  ShieldCheck, Settings, Inbox, Zap, Filter,
  AlertTriangle, Info
} from 'lucide-react';

/** 
 * ADVANCED CONFIGURATION 
 * Colors mapping for different notification types
 */
const TYPES = {
  alert: { color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100', icon: <Tag size={20} /> },
  booking: { color: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-100', icon: <Calendar size={20} /> },
  security: { color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100', icon: <ShieldCheck size={20} /> },
  system: { color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', icon: <Settings size={20} /> }
};

const MOCK_DATA = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  type: ['alert', 'booking', 'security', 'system'][i % 4],
  title: i % 2 === 0 ? 'Urgent Vehicle Update' : 'New System Announcement',
  message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  time: `${i + 1}h ago`,
  read: i > 3
}));

const NotificationCard = ({ item, onClick, onDelete }) => {
  const config = TYPES[item.type];
  
  return (
    <div 
      onClick={onClick}
      className={`group relative p-6 flex gap-5 transition-all duration-500 hover:scale-[1.01] cursor-pointer
        ${!item.read ? 'bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]' : 'bg-slate-50/50'}
        border-b border-slate-100`}
    >
      {/* Dynamic Icon Wrapper */}
      <div className={`shrink-0 w-14 h-14 rounded-3xl flex items-center justify-center border ${config.bg} ${config.border} ${config.color} transition-colors`}>
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <h4 className={`text-base font-black ${!item.read ? 'text-slate-900' : 'text-slate-500'}`}>
            {item.title}
          </h4>
          <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">{item.time}</span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">{item.message}</p>
        
        {!item.read && (
          <span className="inline-flex mt-3 items-center gap-1.5 text-[10px] font-bold text-cyan-600 uppercase tracking-widest">
            <Zap size={10} fill="currentColor" /> Unread
          </span>
        )}
      </div>

      {/* Delete Action */}
      <button 
        onClick={(e) => onDelete(item.id, e)}
        className="opacity-0 group-hover:opacity-100 p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-2xl transition-all"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(MOCK_DATA);
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    return filter === 'all' ? notifications : notifications.filter(n => n.type === filter);
  }, [notifications, filter]);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({...n, read: true})));

  return (
    <div className="min-h-screen bg-slate-100 py-16 px-4">
      <div className="mx-auto max-w-4xl">
        
        {/* Advanced Header */}
        <div className="bg-slate-900 rounded-[2.5rem] p-8 mb-8 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl font-black mb-2">Notification Center</h1>
            <p className="text-slate-400 font-medium">Manage your alerts and system updates.</p>
          </div>
          {/* Decorative Blob */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-cyan-500 rounded-full blur-[80px] opacity-20"></div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'alert', 'booking', 'security', 'system'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm capitalize transition-all
                ${filter === f ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Main List */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 overflow-hidden">
          {filtered.length > 0 ? (
            <>
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Recent Activity</span>
                <button onClick={markAllRead} className="text-xs font-black text-cyan-600 hover:underline">MARK ALL READ</button>
              </div>
              {filtered.map((n) => (
                <NotificationCard 
                  key={n.id} 
                  item={n} 
                  onClick={() => setNotifications(p => p.map(x => x.id === n.id ? {...x, read: true} : x))}
                  onDelete={(id, e) => { e.stopPropagation(); setNotifications(p => p.filter(x => x.id !== id)); }}
                />
              ))}
            </>
          ) : (
            <div className="p-24 text-center">
              <Inbox size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-black">No notifications found</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;