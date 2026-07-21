import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Car,
  Building2,
  DollarSign,
  ShieldCheck,
  ClipboardList,
  BarChart3,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const sidebarSections = [
  {
    title: 'MAIN',
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard, accent: 'from-slate-900 to-slate-700' },
      { label: 'Reports', to: '/admin/reports', icon: BarChart3, accent: 'from-cyan-500 to-blue-500' },
      { label: 'CMS', to: '/admin/cms', icon: ClipboardList, accent: 'from-amber-500 to-orange-500' },
    ],
  },
  {
    title: 'MANAGE',
    items: [
      { label: 'Cars', to: '/admin/cars', icon: Car, accent: 'from-emerald-500 to-lime-500' },
      { label: 'Dealers', to: '/admin/dealers', icon: Building2, accent: 'from-violet-500 to-fuchsia-500' },
      { label: 'Finance', to: '/admin/finance', icon: DollarSign, accent: 'from-rose-500 to-pink-500' },
      { label: 'Inspections', to: '/admin/inspections', icon: ShieldCheck, accent: 'from-sky-500 to-cyan-500' },
      { label: 'Users', to: '/admin/users', icon: Users, accent: 'from-lime-500 to-emerald-500' },
      { label: 'Settings', to: '/admin/settings', icon: Settings, accent: 'from-slate-500 to-slate-700' },
    ],
  },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('admin-sidebar-collapsed');
      setCollapsed(stored === 'true');
    } catch {
      setCollapsed(false);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('admin-sidebar-collapsed', collapsed.toString());
    } catch {
      // ignore
    }
  }, [collapsed]);

  const isActiveItem = (to) =>
    location.pathname === to || (to !== '/admin/dashboard' && location.pathname.startsWith(to));

  const getLinkClasses = (active) =>
    active
      ? 'group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition duration-200 ease-out bg-gradient-to-r from-slate-900 to-slate-700'
      : 'group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold text-slate-700 transition duration-200 ease-out hover:bg-slate-100 hover:text-slate-900';

  const getIconClasses = (active, accent) =>
    active
      ? `inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white ${accent}`
      : 'inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 group-hover:bg-slate-200';

  return (
    <aside className={`sticky top-6 hidden min-h-[calc(100vh-3rem)] rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl xl:block ${collapsed ? 'w-[90px] px-3 py-6' : 'w-full max-w-[300px] px-6 py-8'}`}>
      <div className={`mb-10 transition-all duration-200 ${collapsed ? 'space-y-0' : 'space-y-4'}`}>
        <div className="flex items-center justify-between gap-3">
          <div className={`inline-flex items-center justify-center rounded-full bg-slate-900 text-xs font-semibold uppercase tracking-[0.36em] text-white ${collapsed ? 'h-9 w-9 p-0' : 'px-3 py-1'}`}>
            ADMIN
          </div>
          <button
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {!collapsed && (
          <>
            <h2 className="text-3xl font-bold text-slate-900">Cars24 Control</h2>
            <p className="text-sm leading-6 text-slate-500">Everything you need to manage listings, users, and platform health in one place.</p>
          </>
        )}
      </div>

      {sidebarSections.map((section) => (
        <div key={section.title} className={`mb-8 ${collapsed ? 'space-y-1' : 'space-y-6'}`}>
          {!collapsed && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">{section.title}</p>
          )}
          <nav className="space-y-2">
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isActiveItem(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`${getLinkClasses(active)} ${collapsed ? 'justify-center px-0' : ''}`}
                  title={item.label}
                >
                  <span className={getIconClasses(active, item.accent)}>
                    <Icon size={18} />
                  </span>
                  <span className={`${collapsed ? 'sr-only' : 'block'}`}>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      ))}

      <div className={`rounded-[2rem] border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 shadow-sm transition ${collapsed ? 'hidden' : 'block'}`}>
        <p className="font-semibold text-slate-900">Support panel</p>
        <p className="mt-2 leading-6">Need help? Use the admin sidebar to jump between the most important workflows.</p>
      </div>

      <button
        type="button"
        onClick={() => {
          try {
            localStorage.removeItem('cars24-role');
            localStorage.removeItem('cars24-user');
          } catch {
            // ignore storage errors
          }
          navigate('/');
        }}
        className={`mt-8 flex w-full items-center gap-3 rounded-3xl bg-slate-900 px-4 py-4 text-white shadow-lg transition ${collapsed ? 'justify-center' : ''}`}
      >
        <div className="rounded-2xl bg-slate-700 p-3">
          <LogOut size={18} />
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-semibold">Sign out</p>
            <p className="text-xs text-slate-300">Return to homepage</p>
          </div>
        )}
      </button>
    </aside>
  );
};

export default Sidebar;
