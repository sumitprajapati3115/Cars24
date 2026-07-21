import React, { useState } from 'react';
import { Search, CheckCircle2, Clock3, Wrench, Car, PackageCheck } from 'lucide-react';

const dummyStatus = {
  'SRV-12345': {
    car: 'Hyundai Creta - MH 01 AB 1234',
    status: 'In Service',
    estimatedCompletion: 'Today, 06:30 PM',
    progress: 'Brake inspection and oil change in progress.',
    serviceType: 'Periodic Service',
    lastUpdate: 'Mechanic confirmed parts availability',
  },
  'SRV-12346': {
    car: 'Honda City - DL 04 XY 5678',
    status: 'Completed',
    estimatedCompletion: 'Completed yesterday',
    progress: 'AC service and detailing completed successfully.',
    serviceType: 'AC Service & Repair',
    lastUpdate: 'Vehicle delivered and quality checked',
  },
};

const TrackServicePage = () => {
  const [ticket, setTicket] = useState('');
  const [result, setResult] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    setResult(dummyStatus[ticket.trim()] || null);
  };

  return (
    <div className="bg-[linear-gradient(135deg,#f8fbff_0%,#fef3f2_50%,#fefce8_100%)]">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="rounded-[1.5rem] bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-500 p-6 text-white shadow-lg">
            <form onSubmit={handleTrack} className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center rounded-full border border-white/30 bg-white/20 px-4 py-3 backdrop-blur">
                <Search size={18} className="text-white" />
                <input
                  value={ticket}
                  onChange={(e) => setTicket(e.target.value)}
                  placeholder="Enter service ID"
                  className="ml-3 w-full bg-transparent outline-none placeholder:text-white/80"
                />
              </div>
              <button className="rounded-full bg-white px-6 py-3 font-semibold text-cyan-700 transition hover:-translate-y-0.5 hover:bg-cyan-50">
                Track Now
              </button>
            </form>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-cyan-50 to-violet-50 p-6">
              {result ? (
                <>
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 size={16} />
                    <span>Service found</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{result.car}</h3>
                  <p className="mt-2 text-slate-600">{result.progress}</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Clock3 size={16} />
                        <span className="font-semibold">Status</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{result.status}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                      <div className="flex items-center gap-2 text-slate-700">
                        <PackageCheck size={16} />
                        <span className="font-semibold">ETA</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{result.estimatedCompletion}</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-sm font-semibold text-slate-800">Service type</p>
                    <p className="mt-1 text-sm text-slate-600">{result.serviceType}</p>
                    <p className="mt-3 text-sm font-semibold text-slate-800">Last update</p>
                    <p className="mt-1 text-sm text-slate-600">{result.lastUpdate}</p>
                  </div>
                </>
              ) : (
                <div className="text-slate-600">
                  <p className="font-semibold text-slate-800">Enter a service ID to see your progress.</p>
                  <p className="mt-2">Try one of these sample IDs:</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">SRV-12345</span>
                    <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">SRV-12346</span>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-amber-50 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-slate-800">
                <Wrench size={18} />
                <span className="font-semibold">What we update</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2 rounded-xl bg-white/80 p-2"><Car size={16} className="text-cyan-600" /> Vehicle inspection started</li>
                <li className="flex items-center gap-2 rounded-xl bg-white/80 p-2"><Wrench size={16} className="text-violet-600" /> Spare part installation</li>
                <li className="flex items-center gap-2 rounded-xl bg-white/80 p-2"><Clock3 size={16} className="text-amber-600" /> Estimated completion time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackServicePage;
