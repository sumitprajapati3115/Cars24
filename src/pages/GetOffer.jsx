import { useState } from 'react';
import { ArrowRight, User, Phone, Car, MapPin, ShieldCheck } from 'lucide-react';

const GetOffer = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    regNo: '',
    city: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="mb-6 rounded-[1.75rem] bg-slate-900 p-6 text-white shadow-lg">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Instant seller form</p>
            <h2 className="mt-4 text-2xl font-bold">Start your sale today</h2>
            <p className="mt-2 text-sm text-slate-200">Share your details and we will contact you with a seller offer.</p>
          </div>
          {!submitted ? (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><User className="h-5 w-5 text-slate-400" /></div>
                <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><Phone className="h-5 w-5 text-slate-400" /></div>
                <input name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><Car className="h-5 w-5 text-slate-400" /></div>
                <input name="regNo" placeholder="Registration No. (e.g., DL5CAF1234)" value={formData.regNo} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><MapPin className="h-5 w-5 text-slate-400" /></div>
                <input name="city" placeholder="City" value={formData.city} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-orange-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600">
                Get Valuation <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-slate-900">Offer Request Sent!</h3>
              <p className="mt-2 text-slate-600">Thank you! Our team will contact you soon with the best price for your car.</p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', phone: '', regNo: '', city: '' });
                }}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-400"
              >
                Submit Another Request
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GetOffer;