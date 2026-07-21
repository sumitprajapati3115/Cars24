import { Zap, Percent, Calendar, FileText, Banknote, ShieldCheck, UserCheck, FileSignature, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const CarLoan = () => {
  const benefits = [
    { title: 'Quick Approval', description: 'Get your loan sanctioned in minutes with our digital process.', icon: Zap },
    { title: 'Competitive Rates', description: 'Interest rates starting from as low as 8.5% p.a.', icon: Percent },
    { title: 'Flexible Tenure', description: 'Choose a repayment period from 1 to 7 years that suits you.', icon: Calendar },
    { title: 'Minimal Paperwork', description: 'A completely hassle-free and digital documentation process.', icon: FileText },
    { title: 'High Loan Amount', description: 'We offer up to 100% on-road funding for your new car.', icon: Banknote },
    { title: 'No Hidden Charges', description: 'Enjoy complete transparency with no surprise fees.', icon: ShieldCheck },
  ];

  const documentsSalaried = [
    'Proof of Identity (Aadhaar, PAN Card)',
    'Proof of Address (Utility Bill, Passport)',
    'Latest 3 months salary slips',
    'Form 16 or Income Tax Returns',
    '6 months bank statement',
  ];

  const documentsSelfEmployed = [
    'Proof of Identity & Address',
    'Proof of business (GST registration, etc.)',
    'Last 2 years Income Tax Returns',
    'Audited financials (Balance Sheet, P&L)',
    '6 months primary bank statement',
  ];

  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Benefits Section */}
        <section>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Why Finance With AUTOX?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              We partner with leading banks to bring you the best financing options available.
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

        {/* Eligibility & Documents Section */}
        <section className="mt-24">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Eligibility */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-bold text-slate-900">Eligibility Criteria</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Age</h4>
                    <p className="text-slate-600">Between 21 and 65 years at the time of loan maturity.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Income</h4>
                    <p className="text-slate-600">Stable income source (salaried or self-employed) with minimum required earnings.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
                    <FileSignature className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Credit Score</h4>
                    <p className="text-slate-600">A credit score of 750 or above is generally preferred for quick approval.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Documents */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-bold text-slate-900">Documents Required</h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-slate-800">For Salaried Individuals</h4>
                  <ul className="mt-3 list-disc list-inside space-y-2 text-sm text-slate-600">
                    {documentsSalaried.map(doc => <li key={doc}>{doc}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">For Self-Employed</h4>
                  <ul className="mt-3 list-disc list-inside space-y-2 text-sm text-slate-600">
                    {documentsSelfEmployed.map(doc => <li key={doc}>{doc}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-24">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 to-cyan-950 p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-3xl font-bold text-white">Ready to Apply?</h3>
                <p className="mt-3 max-w-xl text-cyan-100">
                  Check your loan eligibility now. It's free and won't impact your credit score.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link to="/finance/loan-offers" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-cyan-400">
                  View Loan Offers
                </Link>
                <Link to="/finance/emi-calculator" className="inline-flex items-center justify-center rounded-full bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                  Calculate Your EMI
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CarLoan;