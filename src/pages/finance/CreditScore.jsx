import { useState } from 'react';
import { ShieldCheck, Zap, TrendingUp, ArrowRight, User, Phone, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const CreditScore = () => {
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Generate a random score for mock purposes
    const randomScore = Math.floor(Math.random() * (850 - 650 + 1)) + 650;
    setScore(randomScore);
    setSubmitted(true);
  };

  const getScoreCategory = (s) => {
    if (s >= 800) return { text: 'Excellent', color: 'text-emerald-600' };
    if (s >= 750) return { text: 'Very Good', color: 'text-green-600' };
    if (s >= 700) return { text: 'Good', color: 'text-yellow-600' };
    return { text: 'Fair', color: 'text-orange-600' };
  };

  const scoreCategory = score ? getScoreCategory(score) : null;

  const importance = [
    { title: 'Better Loan Offers', description: 'A higher score gets you lower interest rates and better terms.', icon: TrendingUp },
    { title: 'Faster Approval', description: 'Good credit history speeds up the loan verification and approval process.', icon: Zap },
    { title: 'Higher Loan Amount', description: 'Lenders are more willing to offer higher loan amounts to those with good credit.', icon: ShieldCheck },
  ];

  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Main content area */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Left side: Form/Result */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
            {!submitted ? (
              <>
                <div className="mb-6 rounded-[1.75rem] bg-slate-900 p-6 text-white shadow-lg">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Free & Instant</p>
                  <h2 className="mt-4 text-2xl font-bold">Get Your Credit Report</h2>
                  <p className="mt-2 text-sm text-slate-200">This will not impact your credit score.</p>
                </div>
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><User className="h-5 w-5 text-slate-400" /></div>
                    <input name="name" placeholder="Full Name (as on PAN)" required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
                  </div>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><Phone className="h-5 w-5 text-slate-400" /></div>
                    <input name="phone" type="tel" placeholder="Phone Number" required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
                  </div>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"><CreditCard className="h-5 w-5 text-slate-400" /></div>
                    <input name="pan" placeholder="PAN Card Number" required className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
                  </div>
                  <div className="flex items-start gap-3 pt-2">
                    <input type="checkbox" id="consent" required className="mt-1 h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                    <label htmlFor="consent" className="text-xs text-slate-600">
                      By proceeding, you agree to our Terms & Conditions and allow us to check your credit report.
                    </label>
                  </div>
                  <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-cyan-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-cyan-600">
                    Check Score Now <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-900">Your Credit Score</h3>
                <div className="relative my-8 mx-auto h-40 w-40">
                  <svg className="h-full w-full" viewBox="0 0 36 36">
                    <path
                      className="text-slate-200"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className={scoreCategory.color}
                      strokeDasharray={`${((score - 300) / 600) * 100}, 100`}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-slate-800">{score}</span>
                    <span className={`text-sm font-bold ${scoreCategory.color}`}>{scoreCategory.text}</span>
                  </div>
                </div>
                <p className="text-slate-600">
                  An <span className="font-bold">{scoreCategory.text.toLowerCase()}</span> score makes you eligible for the best loan offers from our partners.
                </p>
                <Link to="/finance/loan-offers" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600">
                  View Recommended Offers <ArrowRight className="h-4 w-4" />
                </Link>
                <button onClick={() => setSubmitted(false)} className="mt-3 text-sm text-slate-500 hover:text-slate-700">Check another score</button>
              </div>
            )}
          </div>

          {/* Right side: Information */}
          <div className="space-y-8">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-bold text-slate-900">Why Your Score Matters</h3>
              <div className="space-y-6">
                {importance.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-orange-50 to-amber-50 p-8">
                <h3 className="text-2xl font-bold text-slate-900">Powered by Experts</h3>
                <p className="mt-3 text-slate-700">We partner with official credit bureaus to provide you with an accurate and secure credit report.</p>
                <div className="mt-6 flex items-center gap-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/CIBIL_Logo.svg/2560px-CIBIL_Logo.svg.png" alt="CIBIL" className="h-8" />
                    <img src="https://www.experian.in/consumer/images/experian_logo_red.svg" alt="Experian" className="h-8" />
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditScore;