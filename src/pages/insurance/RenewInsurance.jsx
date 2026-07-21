import React, { useState } from 'react';
import { 
  RefreshCw, Clock, ShieldAlert, BadgePercent, 
  Smartphone, FileText, CheckCircle2, ArrowRight, 
  AlertTriangle, ShieldCheck, Star, ChevronDown, 
  ChevronUp, CalendarClock, Zap, ThumbsUp
} from 'lucide-react';

/**
 * ==========================================
 * DATA CONFIGURATIONS
 * ==========================================
 */

const STATS = [
  { label: 'Average Renewal Time', value: '2 Mins', icon: Zap, bg: 'bg-amber-100', color: 'text-amber-600' },
  { label: 'Saved on Premium', value: 'Upto 75%', icon: BadgePercent, bg: 'bg-rose-100', color: 'text-rose-600' },
  { label: 'Happy Renewals', value: '1.2M+', icon: Star, bg: 'bg-pink-100', color: 'text-pink-600' },
  { label: 'Paperwork Required', value: 'Zero', icon: FileText, bg: 'bg-orange-100', color: 'text-orange-600' },
];

const BENEFITS = [
  { title: 'Protect Your NCB', desc: 'Renew before expiry to keep your No Claim Bonus intact and get up to 50% discount.', icon: BadgePercent, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { title: 'No Vehicle Inspection', desc: 'Skip the hassle of physical or digital inspections by renewing on time.', icon: ShieldCheck, color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { title: 'Instant Policy Copy', desc: 'Get your renewed policy document instantly on WhatsApp and Email.', icon: Smartphone, color: 'bg-rose-50 text-rose-600 border-rose-200' },
  { title: 'Avoid Legal Penalties', desc: 'Stay compliant with traffic laws and avoid heavy challans up to ₹2,000.', icon: ShieldAlert, color: 'bg-amber-50 text-amber-600 border-amber-200' },
];

const EXPIRED_RISKS = [
  { issue: 'Loss of No Claim Bonus (NCB) after 90 days', icon: AlertTriangle },
  { issue: 'Mandatory vehicle inspection required', icon: AlertTriangle },
  { issue: 'Risk of heavy traffic fines & challans', icon: AlertTriangle },
  { issue: 'No financial cover in case of an accident today', icon: AlertTriangle },
];

const PROCESS_STEPS = [
  { title: 'Enter Details', desc: 'Just enter your previous policy number or car registration number.', icon: FileText },
  { title: 'Review & Customize', desc: 'Check your current plan, update IDV, or add new riders if needed.', icon: RefreshCw },
  { title: 'Make Payment', desc: 'Pay securely using UPI, Credit/Debit Card, or Netbanking.', icon: Smartphone },
  { title: 'Get Policy Instantly', desc: 'Download your renewed policy instantly. No waiting period!', icon: CheckCircle2 },
];

const TESTIMONIALS = [
  { name: 'Sanjay Gupta', time: 'Renewed 2 hours ago', text: 'Literally took me 2 minutes to renew. My previous insurer was asking for inspection, but here it was done instantly. Saved my 40% NCB!', rating: 5 },
  { name: 'Neha Sharma', time: 'Renewed yesterday', text: 'The WhatsApp reminder saved me! My policy was expiring at midnight. Quick payment and got the PDF on WhatsApp instantly.', rating: 5 },
  { name: 'Vikram Singh', time: 'Renewed 3 days ago', text: 'Switched from my old insurer to this platform. Kept my NCB and still saved 25% on the overall premium. Highly recommended.', rating: 4 },
];

const FAQS = [
  { q: 'Can I renew my policy if it has already expired?', a: 'Yes, you can. However, if it has been expired for a few days, a quick digital self-inspection might be required. If it has expired for more than 90 days, you will lose your No Claim Bonus (NCB).' },
  { q: 'Can I change my insurance provider during renewal?', a: 'Absolutely! You can switch to a different insurance company while renewing. Your NCB will be easily transferred to the new provider without any hassle.' },
  { q: 'What is a Grace Period?', a: 'A grace period (usually 30-90 days) is the extra time given after your policy expires to renew it without losing your NCB. However, during this period, your car is NOT covered against any damages.' },
  { q: 'Do I need previous policy documents?', a: 'If you are renewing with the same provider, you usually just need your policy number. If switching, having the previous policy copy handy makes the NCB transfer smoother.' },
];

/**
 * ==========================================
 * SUB-COMPONENTS
 * ==========================================
 */

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-2xl mb-4 overflow-hidden bg-white transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-slate-50"
      >
        <span className="font-semibold text-lg text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="text-rose-500" /> : <ChevronDown className="text-slate-400" />}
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

const RenewInsurance = () => {
  const [searchType, setSearchType] = useState('policy'); // 'policy' or 'vehicle'

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Dynamic Warm Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 z-0"></div>
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-rose-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
                <Clock className="w-4 h-4 animate-spin-slow" />
                <span className="text-sm font-bold tracking-wide uppercase">Don't let your policy lapse</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
                Renew Instantly. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500">
                  Zero Paperwork.
                </span>
              </h1>
              <p className="text-lg text-slate-700 max-w-xl leading-relaxed">
                Keep your No Claim Bonus safe. Renew your car or bike insurance in less than 2 minutes without any physical inspection.
              </p>
              
              <div className="pt-4 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  <span className="font-semibold text-slate-700">Keep up to 50% NCB</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  <span className="font-semibold text-slate-700">Instant PDF</span>
                </div>
              </div>
            </div>

            {/* Right Quick Renew Form */}
            <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute -top-5 -right-5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold px-4 py-2 rounded-xl shadow-lg transform rotate-6 animate-bounce">
                Superfast!
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-6">Quick Policy Renewal</h3>
              
              {/* Tabs */}
              <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
                <button 
                  onClick={() => setSearchType('policy')}
                  className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${searchType === 'policy' ? 'bg-white shadow-sm text-rose-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Policy Number
                </button>
                <button 
                  onClick={() => setSearchType('vehicle')}
                  className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${searchType === 'vehicle' ? 'bg-white shadow-sm text-rose-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Vehicle Number
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-slate-600 text-sm font-medium mb-2">
                    {searchType === 'policy' ? 'Enter Previous Policy Number' : 'Enter Vehicle Registration Number'}
                  </label>
                  <input 
                    type="text" 
                    placeholder={searchType === 'policy' ? 'e.g. POL-123456789' : 'e.g. MH 01 AB 1234'} 
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition"
                  />
                </div>
                
                <button className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black text-lg hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] transform hover:-translate-y-1 transition-all flex justify-center items-center gap-2">
                  Fetch Policy Details <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 flex gap-3">
                <ShieldCheck className="w-6 h-6 text-amber-500 flex-shrink-0" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your details are 100% secure. We use 256-bit encryption to protect your data during the renewal process.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="relative z-20 -mt-12 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
            {STATS.map((stat, idx) => (
              <div key={idx} className={`flex flex-col items-center text-center ${idx !== 0 ? 'pl-8' : ''}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-black text-slate-900">{stat.value}</h4>
                <p className="text-slate-500 text-sm font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY RENEW ON TIME (Benefits vs Risks) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Why Timely Renewal Matters</h2>
            <p className="text-lg text-slate-600">Don't wait for the expiry date. Renewing early keeps your benefits safe.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            
            {/* The Good */}
            <div className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <ThumbsUp className="text-emerald-500 w-8 h-8" />
                Benefits of Active Renewal
              </h3>
              <div className="space-y-6">
                {BENEFITS.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${item.color}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                      <p className="text-slate-600 text-sm mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* The Bad (Expired Risks) */}
            <div className="bg-rose-50 p-8 md:p-10 rounded-[2rem] border border-rose-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <CalendarClock className="text-rose-500 w-8 h-8" />
                Risks of Expired Policy
              </h3>
              <div className="space-y-6">
                {EXPIRED_RISKS.map((risk, idx) => (
                  <div key={idx} className="flex gap-4 items-center bg-white p-4 rounded-xl border border-rose-100 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 text-rose-500">
                      <risk.icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-slate-700">{risk.issue}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-rose-500 text-white p-6 rounded-2xl flex gap-4 items-center shadow-lg shadow-rose-200">
                <AlertTriangle className="w-10 h-10 flex-shrink-0 text-rose-200" />
                <div>
                  <h4 className="font-bold text-lg">Don't risk it!</h4>
                  <p className="text-rose-100 text-sm mt-1">If police catch you with an expired policy, the challan is usually more than the premium itself.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. HOW TO RENEW (Stepper) */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4">Renewal as easy as 1-2-3-4</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">Our fully digital process ensures you spend less time filling forms and more time enjoying peace of mind.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-slate-700 z-0"></div>
            
            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-full bg-slate-800 border-4 border-slate-900 shadow-xl flex items-center justify-center mb-6 group-hover:bg-rose-500 group-hover:scale-110 transition-all duration-300">
                  <step.icon className="w-8 h-8 text-rose-400 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Step {idx + 1}</h3>
                <h4 className="text-rose-300 font-semibold mb-2">{step.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed px-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Real Stories, Real Relief</h2>
            <p className="text-lg text-slate-600">See how easy renewal is for our customers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-amber-100 hover:shadow-xl transition-shadow relative">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 gap-1">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{review.time}</span>
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-rose-400 flex items-center justify-center text-white font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{review.name}</h4>
                      <p className="text-xs text-slate-500">Verified Customer</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Got Questions?</h2>
            <p className="text-lg text-slate-600">Everything you need to know about renewing your policy.</p>
          </div>

          <div>
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="py-20 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block p-4 rounded-full bg-white/20 backdrop-blur-sm mb-6 text-white">
            <RefreshCw className="w-10 h-10 animate-spin-slow" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Don't wait for the last day!</h2>
          <p className="text-rose-100 text-xl mb-10">Renew today to lock in your NCB discount and drive with absolute peace of mind.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 rounded-xl bg-white text-rose-600 font-bold text-lg hover:bg-slate-50 hover:shadow-xl transform hover:-translate-y-1 transition flex justify-center items-center gap-2">
              Renew Now in 2 Mins <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default RenewInsurance;