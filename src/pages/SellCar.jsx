import { useEffect } from 'react';
import { CalendarDays, ShieldCheck, Truck, CreditCard, ArrowRight } from 'lucide-react';

const SELL_BENEFITS = [
  {
    title: 'Free inspection',
    description: 'We inspect your car at your home or nearby center for free.',
    icon: Truck,
  },
  {
    title: 'Quick payout',
    description: 'Receive payment on the same day your car sells.',
    icon: CreditCard,
  },
  {
    title: 'Verified offers',
    description: 'Receive trusted market-checked offers from buyers.',
    icon: ShieldCheck,
  },
];

const SELL_STEPS = [
  {
    title: 'Schedule inspection',
    description: 'Choose a convenient time for a free car inspection.',
    icon: CalendarDays,
  },
  {
    title: 'Get an offer',
    description: 'Receive a transparent offer based on condition and market price.',
    icon: ShieldCheck,
  },
  {
    title: 'Complete sale',
    description: 'Finish paperwork and receive instant payment.',
    icon: CreditCard,
  },
];

const SellCar = () => {
  useEffect(() => {
    // Redirect legacy hash URL to the new page
    if (window.location.hash === '#get-offer') {
      window.location.replace('/get-offer');
    }
    if (window.location.hash === '#inspection') {
      window.location.replace('/inspection');
    }
  }, []);

  // Prevent rendering the page content if a redirect is about to happen.
  const hash = window.location.hash;
  if (hash === '#get-offer' || hash === '#inspection') {
    return null;
  }

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Selling Made Easy</h2>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">Enjoy a hassle-free selling experience with benefits designed for you.</p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {SELL_BENEFITS.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-orange-50 text-orange-600">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] bg-white p-10 shadow-sm">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Three Simple Steps</h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">Follow our straightforward process to sell your car in no time.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {SELL_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              const isInspectionStep = step.title === 'Schedule inspection';

              if (isInspectionStep) {
                return (
                  <a
                    key={step.title}
                    href="/inspection"
                    className="block space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:bg-white hover:shadow-md hover:-translate-y-1"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-orange-500 shadow-sm ring-1 ring-slate-200">
                      <StepIcon className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Step {index + 1}</p>
                    <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                    <p className="text-sm leading-6 text-slate-600">{step.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600">
                      Schedule Now <ArrowRight className="h-4 w-4" />
                    </span>
                  </a>
                );
              }

              return (
                <div key={step.title} className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-orange-500 shadow-sm ring-1 ring-slate-200">
                    <StepIcon className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Step {index + 1}</p>
                  <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="text-sm leading-6 text-slate-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 to-orange-900 p-8 text-center">
          <h3 className="text-3xl font-bold text-white">Ready to get the best price?</h3>
          <p className="mx-auto mt-3 max-w-xl text-orange-100">
            Click the button below to fill out our quick form and receive an instant valuation for your car.
          </p>
          <div className="mt-8">
            <a href="/get-offer" className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-orange-400">
              Get an Instant Offer
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellCar;
