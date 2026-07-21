import React, { useState } from 'react';
import { 
  ShieldCheck, Zap, HeartHandshake, LifeBuoy, ArrowRight, 
  CheckCircle, Star, HelpCircle, ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';

// 1. DATA CONFIGURATIONS
const PARTNERS = [
  { name: 'HDFC Ergo', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/HDFC_ERGO_General_Insurance_Company_logo.svg/320px-HDFC_ERGO_General_Insurance_Company_logo.svg.png' },
  { name: 'ICICI Lombard', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/ICICI_Lombard_logo.svg/320px-ICICI_Lombard_logo.svg.png' },
  { name: 'Bajaj Allianz', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Bajaj_Allianz_General_Insurance_logo.svg/320px-Bajaj_Allianz_General_Insurance_logo.svg.png' },
  { name: 'Go Digit', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Go_Digit_General_Insurance_logo.svg/2560px-Go_Digit_General_Insurance_logo.svg.png' },
  { name: 'Acko', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Acko_General_Insurance_logo.svg/320px-Acko_General_Insurance_logo.svg.png' },
  { name: 'Tata AIG', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Tata_AIG_logo.svg/320px-Tata_AIG_logo.svg.png' },
];

const FAQS = [
  { q: "How long does it take to get a quote?", a: "In less than 60 seconds. Our smart quote engine compares plans from top insurers to give you the best price instantly." },
  { q: "Can I renew an expired insurance policy?", a: "Yes, you can renew your expired car insurance policy instantly on our platform. A quick self-inspection may be required." },
  { q: "Is the process completely digital?", a: "Absolutely. From comparing quotes to receiving your policy document, the entire process is 100% paperless and digital." },
  { q: "What are cashless claims?", a: "With a cashless claim, you can get your car repaired at a network garage without paying anything. The insurer settles the bill directly." }
];

const PLANS = {
    comprehensive: {
        name: 'Comprehensive Cover',
        price: '₹14,499',
        desc: 'All-round protection for your car and you. The most popular and recommended choice.',
        features: [
            'Own Damage Cover',
            'Third-Party Liability',
            'Personal Accident Cover',
            'Theft & Burglary',
            'Natural Disasters (Floods, etc.)',
        ],
        isRecommended: true,
    },
    thirdParty: {
        name: 'Third-Party Only',
        price: '₹8,999',
        desc: 'Covers legal liability for damages to a third-party person or property. Mandatory by law.',
        features: [
            'Injury or Death of Third Party',
            'Damage to Third Party Property',
            'Does NOT cover your own car',
        ],
        isRecommended: false,
    },
    zeroDep: {
        name: 'Zero Depreciation',
        price: '₹18,999',
        desc: 'A comprehensive plan with an add-on that ensures full claim settlement without depreciation cuts.',
        features: [
            'All Comprehensive Benefits',
            'Full Payout for Replaced Parts',
            'No Depreciation Deduction',
            'Higher Claim Amount',
        ],
        isRecommended: false,
    }
};

// 2. REUSABLE UI COMPONENTS
const SectionTitle = ({ title, subtitle, isDark = false }) => (
  <div className="text-center mb-12 px-4">
    <h2 className={`text-4xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    <p className={`text-lg max-w-3xl mx-auto mt-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>
  </div>
);

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
    <div className="w-14 h-14 bg-cyan-50 text-cyan-600 rounded-2xl flex items-center justify-center mb-6">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

// 3. MAIN PAGE
const Insurance = () => {
  const [activePlan, setActivePlan] = useState('comprehensive');
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <div className="bg-slate-50">
      {/* HERO SECTION */}
      <section className="relative bg-slate-900 py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-cyan-200">
              <Star size={14} className="fill-yellow-400 text-yellow-400" /> Rated 4.9/5 by 1 Lakh+ users
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Insurance That <br/><span className="text-cyan-400">Actually Works For You</span>
            </h1>
            <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
              Compare 20+ insurers, get the best premium, and enjoy superfast digital claims.
            </p>
            <div className="flex gap-4">
              <Link to="/get-offer" className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold px-8 py-4 rounded-full flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/20">
                Get Instant Quote <ArrowRight size={20} />
              </Link>
            </div>
        </div>
      </section>

      {/* BENEFITS GRID */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <SectionTitle title="Why Choose AUTOX Insurance?" subtitle="We simplify the complex world of insurance, making it faster, fairer, and more transparent for you." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard icon={Zap} title="Instant Quotes" desc="Compare plans from top insurers in under 60 seconds." />
          <FeatureCard icon={ShieldCheck} title="Zero Paperwork" desc="A 100% digital process from purchase to claims. No hassle." />
          <FeatureCard icon={HeartHandshake} title="24/7 Claim Support" desc="Our dedicated experts are at your service, anytime you need." />
          <FeatureCard icon={LifeBuoy} title="5000+ Garages" desc="A vast network of cashless garages for seamless repairs across India." />
        </div>
      </section>

      {/* PLAN COMPARISON */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Choose Your Perfect Cover" subtitle="From basic liability to all-round protection, we have a plan for every need and budget." />
          <div className="flex justify-center mb-10">
            <div className="bg-slate-100 p-2 rounded-full flex gap-2">
              {Object.keys(PLANS).map(planKey => (
                <button 
                  key={planKey}
                  onClick={() => setActivePlan(planKey)}
                  className={`px-6 py-2 rounded-full font-semibold transition-colors text-sm sm:text-base ${activePlan === planKey ? 'bg-cyan-500 text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}
                >
                  {PLANS[planKey].name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {Object.keys(PLANS).map(planKey => {
              const plan = PLANS[planKey];
              const isActive = activePlan === planKey;
              return (
                <div key={plan.name} className={`border-2 p-8 rounded-3xl transition-all duration-300 ${isActive ? 'border-cyan-500 bg-cyan-50/50 shadow-xl' : 'border-slate-200 bg-white'}`}>
                  {plan.isRecommended && <div className="text-xs text-cyan-700 bg-cyan-100 rounded-full px-3 py-1 inline-block font-semibold mb-4">Recommended</div>}
                  <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                  <p className="text-slate-500 text-sm mb-6 h-10">{plan.desc}</p>
                  <p className="text-4xl font-bold mb-6">{plan.price}<span className="text-sm font-normal text-slate-500">/year</span></p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map(feature => (
                      <li key={feature} className="flex items-center gap-3 text-slate-700">
                        <CheckCircle size={18} className="text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-xl font-bold transition ${isActive ? 'bg-cyan-500 text-white hover:bg-cyan-600' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>
                    Select Plan
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* PARTNER LOGOS */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="font-bold text-slate-500 mb-12 uppercase tracking-widest">Our Trusted Insurance Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center">
            {PARTNERS.map(p => (
              <img key={p.name} src={p.logo} alt={p.name} className="h-10 mx-auto object-contain grayscale opacity-60 transition hover:grayscale-0 hover:opacity-100" />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 max-w-4xl mx-auto px-4">
        <SectionTitle title="Frequently Asked Questions" subtitle="Got doubts? We have the answers to all your questions right here." />
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full flex justify-between items-center text-left p-6 font-semibold text-lg">
                {faq.q}
                <ChevronDown className={`transition-transform duration-300 ${activeFaq === i ? 'rotate-180 text-cyan-500' : ''}`} />
              </button>
              <div className={`grid transition-all duration-300 ease-in-out ${activeFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="text-slate-600 px-6 pb-6">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-slate-900 text-white text-center px-4">
        <SectionTitle title="Ready to Secure Your Ride?" subtitle="Get a free, no-obligation quote for your car insurance in just a few clicks. It's fast, easy, and could save you a lot." isDark={true} />
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/get-offer" className="bg-cyan-500 px-10 py-4 rounded-full font-bold hover:bg-cyan-400 transition-colors">Get Quote Now</Link>
          <Link to="/contact" className="bg-white/10 px-10 py-4 rounded-full font-bold hover:bg-white/20 transition-colors">Talk to an Expert</Link>
        </div>
      </section>
    </div>
  );
};

export default Insurance;