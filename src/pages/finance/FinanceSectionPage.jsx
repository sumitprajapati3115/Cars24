import { Link } from 'react-router-dom';

const FinanceSectionPage = ({
  title,
  subtitle,
  accent = 'from-cyan-600 via-blue-600 to-slate-900',
  points = [],
  stats = [],
}) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className={`overflow-hidden rounded-[2.5rem] border border-slate-200 bg-gradient-to-br ${accent} p-8 text-white shadow-2xl`}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Cars24 Finance</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-100/90">{subtitle}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/finance" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Back to Finance
              </Link>
              <Link to="/contact" className="rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                Talk to Advisor
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Why choose this</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-100">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span className="text-cyan-300">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[1.5rem] bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-200">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinanceSectionPage;
