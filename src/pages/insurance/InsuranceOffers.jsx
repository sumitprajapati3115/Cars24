import React, { useState } from 'react';
import { 
  Tag, Gift, Percent, Copy, CheckCircle2, 
  Zap, Clock, ShieldCheck, ArrowRight, 
  Sparkles, CreditCard, ChevronDown, ChevronUp,
  AlertCircle, Leaf
} from 'lucide-react';

/**
 * ==========================================
 * DATA CONFIGURATIONS
 * ==========================================
 */

const OFFERS = [
  { 
    id: 1, 
    title: 'New Customer Welcome', 
    desc: 'Get a flat 15% off on your first comprehensive car or bike insurance policy.', 
    code: 'WELCOME15', 
    badge: 'NEW USER', 
    color: 'from-pink-500 to-rose-500',
    icon: Sparkles
  },
  { 
    id: 2, 
    title: 'EV Green Shield', 
    desc: 'Special 5% extra discount for Electric Vehicles to promote green energy.', 
    code: 'EVGREEN05', 
    badge: 'ECO-FRIENDLY', 
    color: 'from-emerald-400 to-teal-500',
    icon: Leaf
  },
  { 
    id: 3, 
    title: 'Zero Processing Fee', 
    desc: 'Pay absolutely zero platform or processing fees on any renewal today.', 
    code: 'ZEROFEE', 
    badge: 'LIMITED TIME', 
    color: 'from-orange-400 to-amber-500',
    icon: Zap
  },
  { 
    id: 4, 
    title: 'NCB Super Saver', 
    desc: 'Transfer your policy to us and get up to 50% No Claim Bonus instantly.', 
    code: 'AUTO-APPLIED', 
    badge: 'TOP DEAL', 
    color: 'from-indigo-500 to-violet-500',
    icon: ShieldCheck
  },
  { 
    id: 5, 
    title: 'Credit Card Bonanza', 
    desc: 'Flat ₹500 cashback on paying with HDFC or ICICI Credit Cards.', 
    code: 'BANK500', 
    badge: 'CASHBACK', 
    color: 'from-blue-500 to-cyan-500',
    icon: CreditCard
  },
];

const REDEEM_STEPS = [
  { title: 'Select Policy', desc: 'Choose the insurance plan that fits your needs.' },
  { title: 'Proceed to Checkout', desc: 'Fill in the required vehicle and personal details.' },
  { title: 'Apply Coupon', desc: 'Enter the promo code in the "Apply Offers" section.' },
  { title: 'Enjoy Savings', desc: 'Pay the discounted amount and get your policy instantly!' },
];

const FAQS = [
  { q: 'Can I use multiple coupon codes at once?', a: 'No, you can only apply one promotional coupon code per transaction. We recommend choosing the one that gives you the maximum discount.' },
  { q: 'Is the No Claim Bonus (NCB) a promotional offer?', a: 'No, NCB is your earned right for not making a claim in the previous year. You get it automatically, and you can still apply a promo code on top of it!' },
  { q: 'Why is my promo code showing as invalid?', a: 'The code might have expired, or it might not be applicable to the specific insurance category (e.g., applying a Car insurance code for a Health policy).' },
];

/**
 * ==========================================
 * SUB-COMPONENTS
 * ==========================================
 */

const CouponCard = ({ offer }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (offer.code === 'AUTO-APPLIED') return;
    navigator.clipboard.writeText(offer.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full group overflow-hidden relative">
      {/* Top Banner */}
      <div className={`h-2 w-full bg-gradient-to-r ${offer.color}`}></div>
      
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${offer.color} text-white shadow-sm`}>
            <offer.icon className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 px-3 py-1 rounded-full">
            {offer.badge}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{offer.title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{offer.desc}</p>
      </div>

      {/* Dotted Divider */}
      <div className="relative flex items-center justify-center h-4">
        <div className="absolute left-0 w-3 h-6 bg-slate-50 rounded-r-full -ml-px border-y border-r border-slate-200"></div>
        <div className="w-full border-t-[2px] border-dashed border-slate-200"></div>
        <div className="absolute right-0 w-3 h-6 bg-slate-50 rounded-l-full -mr-px border-y border-l border-slate-200"></div>
      </div>

      {/* Code Section */}
      <div className="p-6 bg-slate-50">
        {offer.code === 'AUTO-APPLIED' ? (
          <div className="w-full py-3 px-4 rounded-xl bg-emerald-100 text-emerald-700 font-bold text-center flex items-center justify-center gap-2 border border-emerald-200">
            <CheckCircle2 className="w-5 h-5" /> Auto-Applied
          </div>
        ) : (
          <button 
            onClick={handleCopy}
            className={`w-full py-3 px-4 rounded-xl border-2 border-dashed font-bold flex items-center justify-between transition-all ${
              copied 
                ? 'bg-emerald-50 border-emerald-300 text-emerald-600' 
                : 'bg-white border-rose-300 text-rose-600 hover:bg-rose-50'
            }`}
          >
            <span className="tracking-widest">{offer.code}</span>
            {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
};

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-pink-100 rounded-2xl mb-4 overflow-hidden bg-white hover:border-pink-300 transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
      >
        <span className="font-semibold text-lg text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="text-pink-500" /> : <ChevronDown className="text-slate-400" />}
      </button>
      <div className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-600 leading-relaxed mt-2">{answer}</p>
      </div>
    </div>
  );
};

/**
 * ==========================================
 * MAIN COMPONENT
 * ==========================================
 */

const InsuranceOffers = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-pink-200 selection:text-pink-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-orange-50 z-0"></div>
        <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-pink-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-orange-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-pulse delay-700"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-10 text-center">
          <div className="inline-flex items-center justify-center p-4 rounded-3xl bg-gradient-to-br from-pink-500 to-orange-500 text-white shadow-xl shadow-pink-500/20 mb-8 animate-bounce">
            <Gift className="w-10 h-10" />
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight">
            Exclusive Deals & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500">
              Smarter Savings.
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Why pay full price? Apply our verified promo codes at checkout and unlock massive discounts on your insurance premium today.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold text-slate-700">
            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-pink-100 shadow-sm"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Verified Codes</span>
            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-pink-100 shadow-sm"><Clock className="w-4 h-4 text-orange-500" /> Updated Today</span>
            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-pink-100 shadow-sm"><Percent className="w-4 h-4 text-pink-500" /> Max Discounts</span>
          </div>
        </div>
      </section>

      {/* 2. OFFERS GRID */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {OFFERS.map((offer) => (
            <CouponCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* 3. HOW TO REDEEM */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-6">
              <Tag className="w-4 h-4" />
              <span className="text-sm font-bold tracking-wide uppercase">Quick Guide</span>
            </div>
            <h2 className="text-4xl font-black mb-4">How to Redeem Offers</h2>
            <p className="text-slate-400 text-lg">It takes less than a minute to claim your discount.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-pink-500/50 to-orange-500/50 z-0"></div>
            
            {REDEEM_STEPS.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center group">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 shadow-xl flex items-center justify-center mb-6 text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400 group-hover:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEWSLETTER / DEAL ALERT */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-r from-pink-500 to-orange-500 rounded-[2.5rem] p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black opacity-10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black mb-4">Never Miss a Deal</h2>
              <p className="text-pink-100 text-lg mb-8 max-w-xl mx-auto">
                Get the latest coupon codes and flash sale alerts delivered straight to your inbox before they expire.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-grow px-6 py-4 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-pink-300"
                />
                <button className="px-8 py-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors shadow-lg">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-pink-200 mt-4 flex items-center justify-center gap-1">
                <AlertCircle className="w-3 h-3" /> No spam, we promise. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Offer FAQs</h2>
            <p className="text-lg text-slate-600">Common questions about our discounts and promo codes.</p>
          </div>
          <div>
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default InsuranceOffers;