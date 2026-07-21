import { Zap, Percent, Calendar, FileText, Banknote, ShieldCheck, UserCheck, FileSignature, Landmark, Car } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoanAgainstCar = () => {
  const benefits = [
    { title: 'Instant Cash', description: 'Get quick access to funds for any personal or business need.', icon: Zap },
    { title: 'High Loan Value', description: 'Get a loan of up to 150% of your car\'s market value.', icon: Banknote },
    { title: 'Keep Your Car', description: 'You continue to use your car as usual during the loan tenure.', icon: Car },
    { title: 'Flexible Repayment', description: 'Choose a repayment tenure from 12 to 60 months.', icon: Calendar },
    { title: 'Simple Documentation', description: 'A hassle-free process with minimal paperwork required.', icon: FileText },
    { title: 'Transparent Process', description: 'No hidden charges, ensuring complete peace of mind.', icon: ShieldCheck },
  ];

  const processSteps = [
    {
      title: 'Apply Online',
      description: 'Fill in your car and personal details in a simple online form.',
      icon: FileSignature,
    },
    {
      title: 'Free Car Valuation',
      description: 'Our experts will conduct a quick, free inspection and valuation of your car.',
      icon: UserCheck,
    },
    {
      title: 'Receive Funds',
      description: 'Once approved, the loan amount is disbursed directly to your bank account.',
      icon: Landmark,
    },
  ];

  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Benefits Section */}
        <section>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Unlock Your Car's Value</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Your car is more than just a vehicle; it's an asset. Use it to secure the funds you need, when you need them.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-cyan-50">
                  <benefit.icon className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="mt-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">A Simple 3-Step Process</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              We've made getting a loan against your car faster and easier than ever.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-slate-200 md:block" aria-hidden="true"></div>
            <div className="relative grid gap-12 md:grid-cols-3">
              {processSteps.map((step, index) => (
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
                <h3 className="text-3xl font-bold text-white">Need Funds Urgently?</h3>
                <p className="mt-3 max-w-xl text-cyan-100">
                  Check your eligibility for a Loan Against Car today. The process is quick, and it won't affect your credit score.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link to="/get-offer" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-cyan-400">
                  Check Eligibility
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-full bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoanAgainstCar;