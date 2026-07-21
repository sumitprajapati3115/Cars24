import { Landmark, Calculator, Percent, ShieldCheck, FileText, CheckCircle, ArrowRight, Car } from 'lucide-react';
import { Link } from 'react-router-dom';

const Finance = () => {
  const financeServices = [
    {
      title: 'Car Loan',
      description: 'Get attractive interest rates and flexible repayment tenures on new and used car loans.',
      link: '/finance/car-loan',
      icon: Landmark,
    },
    {
      title: 'EMI Calculator',
      description: 'Plan your finances by calculating your Equated Monthly Installment (EMI) in advance.',
      link: '/finance/emi-calculator',
      icon: Calculator,
    },
    {
      title: 'Loan Against Car',
      description: 'Unlock the value of your car by availing a loan against it for your financial needs.',
      link: '/finance/loan-against-car',
      icon: Car,
    },
    {
      title: 'Check Credit Score',
      description: 'A good credit score can get you better loan offers. Check yours for free.',
      link: '/finance/credit-score',
      icon: Percent,
    },
  ];

  const steps = [
    {
      title: 'Check Eligibility',
      description: 'Fill a simple form to see if you are eligible for the loan.',
      icon: FileText,
    },
    {
      title: 'Compare Offers',
      description: 'Get multiple offers from our banking partners and choose the best one.',
      icon: ShieldCheck,
    },
    {
      title: 'Get Approved',
      description: 'Complete the documentation and get your loan approved in minutes.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Finance Services Grid */}
        <section>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Our Financial Services</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Everything you need to finance your next car, all in one place.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {financeServices.map((service) => (
              <Link
                to={service.link}
                key={service.title}
                className="group block rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-cyan-50 transition-colors group-hover:bg-cyan-100">
                  <service.icon className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 opacity-0 transition-opacity group-hover:opacity-100">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="mt-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Get Your Loan in 3 Easy Steps</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Our process is designed to be simple, transparent, and incredibly fast.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-slate-200 md:block" aria-hidden="true"></div>
            <div className="relative grid gap-12 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.title} className="relative text-center">
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-slate-200">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500 text-white">
                      <step.icon className="h-8 w-8" />
                    </div>
                  </div>
                  <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Step {index + 1}</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-24">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 to-cyan-950 p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-3xl font-bold text-white">Ready to Get Started?</h3>
                <p className="mt-3 max-w-xl text-cyan-100">
                  Check your loan eligibility now. It's free and won't impact your credit score.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link to="/finance/loan-offers" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-cyan-400">
                  View Loan Offers
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-full bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                  Contact an Expert
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Finance;