import { Landmark, Percent, Receipt, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoanOffers = () => {
  const offers = [
    {
      bank: 'HDFC Bank',
      logo: 'https://cdn.worldvectorlogo.com/logos/hdfc-bank-ltd.svg',
      interestRate: '8.75%',
      processingFee: '0.5%',
      emi: '15,845',
      loanAmount: '7,50,000',
      tenure: '5 Years',
      isTopPick: true,
    },
    {
      bank: 'ICICI Bank',
      logo: 'https://cdn.worldvectorlogo.com/logos/icici-bank-ltd.svg',
      interestRate: '9.10%',
      processingFee: '1.0%',
      emi: '16,012',
      loanAmount: '7,50,000',
      tenure: '5 Years',
      isTopPick: false,
    },
    {
      bank: 'Axis Bank',
      logo: 'https://cdn.worldvectorlogo.com/logos/axis-bank.svg',
      interestRate: '9.25%',
      processingFee: '0.75%',
      emi: '16,068',
      loanAmount: '7,50,000',
      tenure: '5 Years',
      isTopPick: false,
    },
    {
      bank: 'State Bank of India',
      logo: 'https://cdn.worldvectorlogo.com/logos/state-bank-of-india.svg',
      interestRate: '8.90%',
      processingFee: '0.25%',
      emi: '15,920',
      loanAmount: '7,50,000',
      tenure: '5 Years',
      isTopPick: false,
    },
  ];

  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">For a loan of ₹7,50,000 over 5 years</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {offers.map((offer) => (
            <div
              key={offer.bank}
              className={`relative overflow-hidden rounded-[2rem] border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                offer.isTopPick ? 'border-cyan-400 ring-2 ring-cyan-100' : 'border-slate-200'
              }`}
            >
              {offer.isTopPick && (
                <div className="absolute -right-10 top-2 rotate-45 bg-cyan-500 px-10 py-1 text-center text-xs font-semibold uppercase text-white">
                  Top Pick
                </div>
              )}
              <div className="p-8">
                <div className="flex items-center gap-4">
                  <img src={offer.logo} alt={`${offer.bank} logo`} className="h-12 w-12 object-contain" />
                  <h3 className="text-2xl font-bold text-slate-900">{offer.bank}</h3>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-6 border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-3">
                    <Percent className="h-6 w-6 text-cyan-600" />
                    <div>
                      <p className="text-sm text-slate-500">Interest Rate</p>
                      <p className="font-bold text-slate-800">{offer.interestRate} p.a.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Receipt className="h-6 w-6 text-cyan-600" />
                    <div>
                      <p className="text-sm text-slate-500">Processing Fee</p>
                      <p className="font-bold text-slate-800">{offer.processingFee}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-b-[1.9rem] bg-gradient-to-r from-cyan-50 to-blue-50 p-6">
                <div>
                  <p className="text-sm text-slate-600">Monthly EMI</p>
                  <p className="text-2xl font-bold text-slate-900">₹{offer.emi}</p>
                </div>
                <Link to="#" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-600">
                  Select Offer <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoanOffers;