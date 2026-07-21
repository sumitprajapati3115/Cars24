import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const Inspection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="mb-6 rounded-[1.75rem] bg-slate-900 p-6 text-white shadow-lg">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Free Doorstep Inspection</p>
            <h2 className="mt-4 text-2xl font-bold">Book Your Slot</h2>
            <p className="mt-2 text-sm text-slate-200">Our team will visit you at your convenience.</p>
          </div>
          {!submitted ? (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block text-sm font-semibold text-slate-700">
                Full name
                <input
                  placeholder="Your name"
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Phone number
                <input
                  placeholder="Enter phone"
                  type="tel"
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Car Registration No.
                <input
                  placeholder="DL5CAF1234"
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Preferred Date
                  <input
                    type="date"
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                </label>
                <label className="block text-sm font-semibold text-slate-700">
                  Time Slot
                  <select required className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100">
                    <option>9 AM - 12 PM</option>
                    <option>12 PM - 3 PM</option>
                    <option>3 PM - 6 PM</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600">
                Schedule Inspection <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-slate-900">Inspection Scheduled!</h3>
                <p className="mt-2 text-slate-600">Thank you! Our team will contact you shortly to confirm your appointment.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-400">
                    Schedule Another
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Inspection;