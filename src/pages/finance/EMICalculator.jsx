import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Banknote, Percent, Calendar, ArrowRight } from 'lucide-react';

const EMICalculator = () => {
  const [amount, setAmount] = useState(500000);
  const [interest, setInterest] = useState(9.5);
  const [tenure, setTenure] = useState(5); // in years

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  useEffect(() => {
    const principal = parseFloat(amount);
    const rate = parseFloat(interest) / 100 / 12;
    const months = parseFloat(tenure) * 12;

    if (principal > 0 && rate > 0 && months > 0) {
      const emiValue = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
      const totalPaymentValue = emiValue * months;
      const totalInterestValue = totalPaymentValue - principal;

      setEmi(Math.round(emiValue));
      setTotalPayment(Math.round(totalPaymentValue));
      setTotalInterest(Math.round(totalInterestValue));
    } else {
      setEmi(0);
      setTotalPayment(0);
      setTotalInterest(0);
    }
  }, [amount, interest, tenure]);

  const pieData = [
    { name: 'Principal Amount', value: amount },
    { name: 'Total Interest', value: totalInterest },
  ];

  const COLORS = ['#06b6d4', '#f97316']; // cyan-500, orange-500

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* Left Side: Inputs */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">Loan Parameters</h2>

            {/* Loan Amount */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-slate-700">Loan Amount</label>
                <div className="flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-cyan-700">
                  <Banknote className="h-4 w-4" />
                  <span className="font-bold">{formatCurrency(amount)}</span>
                </div>
              </div>
              <input
                type="range"
                min="50000"
                max="5000000"
                step="10000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-cyan-500"
              />
            </div>

            {/* Interest Rate */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-slate-700">Interest Rate</label>
                <div className="flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-orange-700">
                  <Percent className="h-4 w-4" />
                  <span className="font-bold">{interest.toFixed(1)} %</span>
                </div>
              </div>
              <input
                type="range"
                min="5"
                max="20"
                step="0.1"
                value={interest}
                onChange={(e) => setInterest(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-orange-500"
              />
            </div>

            {/* Loan Tenure */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-slate-700">Loan Tenure</label>
                <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  <Calendar className="h-4 w-4" />
                  <span className="font-bold">{tenure} {tenure > 1 ? 'Years' : 'Year'}</span>
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-500"
              />
            </div>
          </div>

          {/* Right Side: Results */}
          <div className="sticky top-28 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">Your Loan Summary</h2>

            <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-100 p-6 text-center">
              <p className="text-sm uppercase tracking-widest text-cyan-800">Monthly EMI</p>
              <p className="my-2 text-5xl font-black text-cyan-900">{formatCurrency(emi)}</p>
            </div>

            <div className="mt-6 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3 text-sm">
                <span className="font-semibold text-slate-600">Principal Amount</span>
                <span className="font-bold text-slate-800">{formatCurrency(amount)}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3 text-sm">
                <span className="font-semibold text-slate-600">Total Interest</span>
                <span className="font-bold text-slate-800">{formatCurrency(totalInterest)}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-100 p-3 text-sm ring-1 ring-slate-200">
                <span className="font-semibold text-slate-700">Total Payment</span>
                <span className="font-bold text-slate-900">{formatCurrency(totalPayment)}</span>
              </div>
            </div>

            <a href="/finance/loan-offers" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600">
              Apply for Loan <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;