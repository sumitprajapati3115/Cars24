import React, { useState, useId } from 'react';
import { 
  Car, ShieldCheck, Zap, HeartHandshake, LifeBuoy, 
  CheckCircle2, XCircle, ArrowRight, Star, ChevronDown, 
  ChevronUp, Wrench, Clock, FileText, PhoneCall, 
  MapPin, BadgePercent, Umbrella
} from 'lucide-react';

/**
 * ==========================================
 * DATA CONFIGURATIONS
 * ==========================================
 */

const STATS = [
  { label: 'Network Garages', value: '8,500+', icon: Wrench, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Claim Settlement', value: '98.5%', icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Happy Customers', value: '2.5M+', icon: Star, color: 'text-amber-500', bg: 'bg-amber-100' },
  { label: 'Support Available', value: '24/7', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-100' },
];

const PLANS = [
  {
    id: 'comprehensive',
    name: 'Comprehensive Cover',
    badge: 'Most Popular',
    desc: 'Complete 360° protection for your car against all unforeseen events.',
    price: '₹2,499',
    color: 'from-blue-600 to-indigo-700',
    features: [
      { text: 'Third-party liability', included: true },
      { text: 'Accidents & Collisions', included: true },
      { text: 'Theft & Fire', included: true },
      { text: 'Natural Disasters (Floods, Earthquakes)', included: true },
      { text: 'Personal Accident Cover', included: true },
      { text: 'Add-on Compatibility', included: true },
    ]
  },
  {
    id: 'third-party',
    name: 'Third-Party Only',
    badge: 'Mandatory',
    desc: 'Basic legal protection to cover damages to others.',
    price: '₹1,250',
    color: 'from-emerald-500 to-teal-600',
    features: [
      { text: 'Third-party liability', included: true },
      { text: 'Accidents & Collisions', included: false },
      { text: 'Theft & Fire', included: false },
      { text: 'Natural Disasters (Floods, Earthquakes)', included: false },
      { text: 'Personal Accident Cover', included: true },
      { text: 'Add-on Compatibility', included: false },
    ]
  },
  {
    id: 'standalone',
    name: 'Own Damage (OD)',
    badge: 'Flexible',
    desc: 'For cars that already have an active Third-Party policy.',
    price: '₹1,899',
    color: 'from-purple-600 to-pink-600',
    features: [
      { text: 'Third-party liability', included: false },
      { text: 'Accidents & Collisions', included: true },
      { text: 'Theft & Fire', included: true },
      { text: 'Natural Disasters (Floods, Earthquakes)', included: true },
      { text: 'Personal Accident Cover', included: false },
      { text: 'Add-on Compatibility', included: true },
    ]
  }
];

const ADDONS = [
  { title: 'Zero Depreciation', desc: 'Get full claim amount without any deduction for part wear & tear.', icon: ShieldCheck, color: 'bg-rose-50 text-rose-600 border-rose-200' },
  { title: 'Engine Protection', desc: 'Covers engine damage due to water ingression or oil leaks.', icon: Wrench, color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { title: 'Roadside Assistance (RSA)', desc: '24/7 emergency support for towing, flat tyre, or battery jump-start.', icon: LifeBuoy, color: 'bg-amber-50 text-amber-600 border-amber-200' },
  { title: 'Consumables Cover', desc: 'Covers cost of engine oil, nuts, bolts, and coolants during a claim.', icon: Zap, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { title: 'Return to Invoice', desc: 'Get the original on-road price of the car in case of total loss or theft.', icon: FileText, color: 'bg-purple-50 text-purple-600 border-purple-200' },
  { title: 'NCB Protection', desc: 'Keep your No Claim Bonus intact even after making one claim in a year.', icon: BadgePercent, color: 'bg-cyan-50 text-cyan-600 border-cyan-200' },
];

const PROCESS_STEPS = [
  { title: 'Register Claim', desc: 'Call us or use our app to intimate the claim immediately after the incident.', icon: PhoneCall },
  { title: 'Survey & Inspection', desc: 'Our surveyor will inspect the car digitally or visit the garage within 24 hours.', icon: FileText },
  { title: 'Repair at Network', desc: 'Send your car to any of our 8,500+ cashless network garages.', icon: MapPin },
  { title: 'Drive Away', desc: 'We settle the bill directly with the garage. You just pay the deductible.', icon: Car },
];

const TESTIMONIALS = [
  { name: 'Rahul Sharma', city: 'Delhi', text: 'The claim process was super smooth. My car was repaired at a cashless garage without me paying a single rupee upfront for the repairs.', rating: 5 },
  { name: 'Priya Patel', city: 'Mumbai', text: 'I saved almost 40% on my premium compared to my previous insurer. The Zero Dep add-on is highly recommended!', rating: 5 },
  { name: 'Amit Singh', city: 'Bangalore', text: 'Roadside assistance reached me within 30 minutes when my car broke down on the highway at night. Incredible service.', rating: 4 },
];

const FAQS = [
  { q: 'What is IDV in car insurance?', a: 'IDV stands for Insured Declared Value. It is the maximum sum assured fixed by the insurer which is provided on theft or total loss of vehicle. Simply put, it is the current market value of your car.' },
  { q: 'What happens to my insurance if I sell my car?', a: 'You can easily transfer the insurance policy to the new owner. Alternatively, you can cancel it and ask for an NCB certificate which you can use for your next car.' },
  { q: 'Is it mandatory to buy Comprehensive Insurance?', a: 'No, by law only Third-Party insurance is mandatory in India. However, Comprehensive Insurance is highly recommended as it covers damages to your own car as well.' },
  { q: 'Can I renew a lapsed car insurance policy?', a: 'Yes, you can renew a lapsed policy. If it has lapsed for more than 90 days, you might lose your No Claim Bonus (NCB) and the car may require a quick digital inspection.' },
];

/**
 * ==========================================
 * SUB-COMPONENTS
 * ==========================================
 */

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const contentId = `${id}-content`;
  return (
    <div className="border border-slate-200 rounded-2xl mb-4 overflow-hidden bg-white transition-all duration-300" role="region" aria-labelledby={`${id}-header`}>
      <button 
        id={`${id}-header`}
        onClick={() => setIsOpen(!isOpen)} 
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        <span className="font-semibold text-lg text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="text-blue-600" aria-hidden="true" /> : <ChevronDown className="text-slate-400" aria-hidden="true" />}
      </button>
      <div id={contentId} className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const PlanCard = ({ plan, active, onClick }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };
  return (
    <div 
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={onClick}
      aria-pressed={active}
      className={`relative rounded-3xl p-8 cursor-pointer transition-all duration-300 border-2 ${active ? 'border-blue-600 shadow-2xl scale-105 bg-white z-10' : 'border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg hover:border-blue-300'}`}
    >
      {plan.badge && active && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg">
          {plan.badge}
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-black text-slate-900">{plan.name}</h3>
        <p className="text-slate-500 mt-2 h-10 text-sm">{plan.desc}</p>
        <div className="mt-6 mb-2">
          <span className="text-4xl font-black text-slate-900">{plan.price}</span>
          <span className="text-slate-500">/year</span>
        </div>
      </div>
      
      <div className="space-y-4 mt-8">
        {plan.features.map((feat, idx) => (
          <div key={idx} className="flex items-start gap-3">
            {feat.included ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
            )}
            <span className={feat.included ? 'text-slate-700' : 'text-slate-400 line-through'}>
              {feat.text}
            </span>
          </div>
        ))}
      </div>

      <button aria-label={`Select ${plan.name} plan`} className={`w-full mt-8 py-3.5 rounded-xl font-bold transition-all ${active ? `bg-gradient-to-r ${plan.color} text-white shadow-lg hover:opacity-90` : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`} type="button">
        Select Plan
      </button>
    </div>
  );
};

/**
 * ==========================================
 * MAIN COMPONENT
 * ==========================================
 */

const CarInsuranceDetail = () => {
  const [activePlan, setActivePlan] = useState('comprehensive');

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900">
      <a href="#main-content" className="sr-only focus:not-sr-only p-2 bg-white text-sm rounded">Skip to main content</a>
      
      {/* 1. HERO SECTION (Vibrant & Dynamic) */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 z-0"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-1000"></div>

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="text-white space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <Umbrella className="w-4 h-4 text-cyan-300" />
                <span className="text-sm font-medium tracking-wide text-cyan-100">India's #1 Rated Car Insurance</span>
              </div>
              <h1 id="insurance-hero-title" className="text-5xl lg:text-7xl font-black leading-tight">
                Protect Your Drive, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                  Save Your Money.
                </span>
              </h1>
              <p className="text-lg text-indigo-100 max-w-xl leading-relaxed">
                Get instant quotes, customize your coverage with premium add-ons, and enjoy a stress-free cashless claim experience across India.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex -space-x-4">
                  <img className="w-12 h-12 rounded-full border-2 border-indigo-900" src="https://i.pravatar.cc/100?img=1" alt="user" />
                  <img className="w-12 h-12 rounded-full border-2 border-indigo-900" src="https://i.pravatar.cc/100?img=2" alt="user" />
                  <img className="w-12 h-12 rounded-full border-2 border-indigo-900" src="https://i.pravatar.cc/100?img=3" alt="user" />
                  <div className="w-12 h-12 rounded-full border-2 border-indigo-900 bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">+2M</div>
                </div>
                <div className="text-indigo-100 text-sm">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                  </div>
                  Trusted by Millions
                </div>
              </div>
            </div>

            {/* Right Form Card (Glassmorphism) */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem] shadow-2xl" role="region" aria-labelledby="quote-card-title">
              <h3 className="text-2xl font-bold text-white mb-6">Get a Quote in 60 Seconds</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="reg-number" className="block text-indigo-100 text-sm mb-2">Car Registration Number</label>
                  <input 
                    id="reg-number"
                    name="regNumber"
                    type="text" 
                    placeholder="e.g. MH 01 AB 1234" 
                    className="w-full px-5 py-4 rounded-xl bg-white/90 text-slate-900 font-bold uppercase tracking-wider focus:outline-none focus:ring-4 focus:ring-cyan-400 placeholder-slate-400 transition"
                  />
                </div>
                <div className="flex items-center gap-4 text-indigo-200 text-sm py-2">
                  <span className="w-full h-px bg-white/20"></span>
                  <span>OR</span>
                  <span className="w-full h-px bg-white/20"></span>
                </div>
                <button className="w-full py-4 rounded-xl bg-transparent border-2 border-white/30 text-white font-bold hover:bg-white/10 transition">
                  Proceed without Car Number
                </button>
                <button className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-900 font-black text-lg hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] transform hover:-translate-y-1 transition-all flex justify-center items-center gap-2">
                  View Prices <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <p className="text-center text-indigo-200/60 text-xs mt-6">By clicking, you agree to our Terms & Conditions.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS & TRUST BAR */}
      <section className="relative z-20 -mt-12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
            {STATS.map((stat, idx) => (
              <div key={idx} className={`flex flex-col items-center text-center ${idx !== 0 ? 'pl-8' : ''}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h4 className="text-2xl font-black text-slate-900">{stat.value}</h4>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COVERAGE PLANS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Choose the Right Protection</h2>
            <p className="text-lg text-slate-600">Don't overpay for insurance. Compare our flexible plans and choose the coverage that perfectly matches your driving needs.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {PLANS.map((plan) => (
              <PlanCard 
                key={plan.id} 
                plan={plan} 
                active={activePlan === plan.id} 
                onClick={() => setActivePlan(plan.id)} 
              />
            ))}
            <div aria-live="polite" className="sr-only" id="active-plan-announcer">{PLANS.find(p=>p.id===activePlan)?.name} selected</div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR ADD-ONS */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Power Up Your Policy with Add-ons</h2>
            <p className="text-lg text-slate-600">Customize your comprehensive plan with these smart add-ons for ultimate peace of mind.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADDONS.map((addon, idx) => (
              <div key={idx} className={`border p-6 rounded-2xl hover:shadow-xl transition-shadow cursor-pointer ${addon.color.split(' ')[2]}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${addon.color.split(' ')[0]} ${addon.color.split(' ')[1]}`}>
                  <addon.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{addon.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLAIM PROCESS (Stepper) */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4">Fast & Cashless Claim Process</h2>
            <p className="text-lg text-slate-400">We hate paperwork as much as you do. Experience lightning-fast claim settlements.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-slate-700 z-0"></div>
            
            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-full bg-slate-800 border-4 border-slate-900 shadow-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 group-hover:scale-110 transition-all duration-300">
                  <step.icon className="w-8 h-8 text-cyan-400 group-hover:text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Step {idx + 1}: {step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed px-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Loved by Car Owners Everywhere</h2>
            <p className="text-lg text-slate-600">Don't just take our word for it. Here's what our customers have to say.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                <div className="text-6xl text-blue-100 absolute top-4 left-6 font-serif">"</div>
                <div className="relative z-10">
                  <div className="flex items-center gap-1 mb-4 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />)}
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{review.name}</h4>
                      <p className="text-xs text-slate-500">{review.city}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Got questions? We've got answers.</p>
          </div>

          <div>
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to secure your ride?</h2>
          <p className="text-indigo-100 text-xl mb-10">Join 2.5 million+ happy customers and save up to 75% on your car insurance premium today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 rounded-xl bg-white text-indigo-600 font-bold text-lg hover:bg-slate-50 hover:shadow-xl transform hover:-translate-y-1 transition">
              Get Quote Now
            </button>
            <button className="px-8 py-4 rounded-xl bg-indigo-800 text-white font-bold text-lg border border-indigo-700 hover:bg-indigo-700 transition flex items-center justify-center gap-2">
              <PhoneCall className="w-5 h-5" /> Request a Callback
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default CarInsuranceDetail;