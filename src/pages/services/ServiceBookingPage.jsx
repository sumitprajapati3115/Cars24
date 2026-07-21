import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Clock3, Wrench, ShieldCheck, CheckCircle2 } from 'lucide-react';

const steps = [
  { title: 'Choose Service', description: 'Pick the service that fits your needs and vehicle.' },
  { title: 'Select Slot', description: 'Choose a convenient date and time for pickup or visit.' },
  { title: 'Confirm Booking', description: 'Get an instant confirmation and service reminder.' },
];

const services = [
  'Periodic Service',
  'Denting & Painting',
  'AC Service & Repair',
  'Battery Replacement',
  'Tyres & Wheel Care',
];

const ServiceBookingPage = () => {
  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Book Your Next Visit</h2>
            <p className="mt-3 text-slate-600">Our experts will help you get back on the road efficiently.</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {services.map((service) => (
                <div key={service} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-cyan-100 p-2 text-cyan-700">
                      <Wrench size={18} />
                    </div>
                    <span className="font-semibold text-slate-800">{service}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-cyan-50 p-6">
              <div className="flex items-center gap-2 text-cyan-700">
                <CalendarDays size={18} />
                <span className="font-semibold">Next available slot: Tomorrow, 10:30 AM</span>
              </div>
              <p className="mt-3 text-sm text-slate-700">Free pickup and drop available for selected services.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">How it works</h3>
              <div className="mt-6 space-y-4">
                {steps.map((step, index) => (
                  <div key={step.title} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{step.title}</p>
                      <p className="text-sm text-slate-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-600">
                <ShieldCheck size={18} />
                <span className="font-semibold">Trusted by 50k+ car owners</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-slate-700">
                <CheckCircle2 size={18} />
                <span>Genuine parts and certified technicians</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-slate-700">
                <Clock3 size={18} />
                <span>Fast turnaround and live updates</span>
              </div>
              <Link to="/contact" className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceBookingPage;
