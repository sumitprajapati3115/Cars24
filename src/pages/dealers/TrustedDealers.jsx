import React from 'react';
import { 
  ShieldCheck, Star, Users, Award, 
  MapPin, CheckCircle2, TrendingUp, BadgeCheck,
  ChevronRight, Heart
} from 'lucide-react';

/**
 * ==========================================
 * DATA CONFIGURATIONS
 * ==========================================
 */
const TRUSTED_DEALERS = [
  { 
    name: 'Elite Car Hub', 
    location: 'Pune, Maharashtra', 
    topPick: 'Best financing support', 
    rating: 4.9,
    dealsCompleted: '1.2k+',
    highlight: 'Lowest Interest Rates'
  },
  { 
    name: 'Urban Wheels', 
    location: 'Connaught Place, Delhi', 
    topPick: 'Best service guarantee', 
    rating: 4.8,
    dealsCompleted: '850+',
    highlight: 'Priority Servicing'
  },
  { 
    name: 'Prime Auto Mart', 
    location: 'Anna Salai, Chennai', 
    topPick: 'Best resale value support', 
    rating: 4.7,
    dealsCompleted: '920+',
    highlight: 'Certified Buy-Back'
  },
];

const TrustedDealers = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-white pt-20 pb-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-100 mb-6">
            <Award className="w-4 h-4" />
            <span className="text-sm font-bold uppercase tracking-widest">Premium Selection</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Gold Standard</span> Dealers
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Only the top 1% of our partner network makes it to this list. Verified, trusted, and preferred by thousands.
          </p>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="max-w-7xl mx-auto px-6 -mt-8">
        <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white flex flex-wrap justify-between gap-8 shadow-2xl">
          {[
            { label: 'Verified Partners', count: '500+' },
            { label: 'Customer Satisfaction', count: '99%' },
            { label: 'Cars Sold Monthly', count: '15k+' },
            { label: 'Cities Covered', count: '45+' },
          ].map((stat, i) => (
            <div key={i} className="flex-1 min-w-[150px]">
              <div className="text-4xl font-black mb-2 text-cyan-400">{stat.count}</div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DEALER GRID */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {TRUSTED_DEALERS.map((dealer, idx) => (
            <article 
              key={dealer.name} 
              className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:border-cyan-200 transition-all duration-300 flex flex-col group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 rounded-3xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                  <BadgeCheck className="w-8 h-8" />
                </div>
                <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-full font-bold text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {dealer.rating}
                </div>
              </div>

              <div className="flex-grow">
                <h3 className="text-2xl font-black text-slate-900 mb-1">{dealer.name}</h3>
                <p className="text-slate-500 flex items-center gap-1 mb-6">
                  <MapPin className="w-4 h-4" /> {dealer.location}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Our Top Pick</p>
                    <p className="font-bold text-slate-900">{dealer.topPick}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 p-3 rounded-xl border border-slate-200 text-center">
                      <div className="text-lg font-black text-slate-900">{dealer.dealsCompleted}</div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Deals</div>
                    </div>
                    <div className="flex-1 p-3 rounded-xl border border-slate-200 text-center">
                      <div className="text-lg font-black text-slate-900">100%</div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Verified</div>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg">
                View Dealer Profile <ChevronRight className="w-5 h-5" />
              </button>
            </article>
          ))}
        </div>
      </main>

      {/* 4. WHY TRUST US */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-16">The Trust Protocol</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: CheckCircle2, title: 'Verified Background', desc: 'Every dealer passes 20+ checks.' },
              { icon: TrendingUp, title: 'Transparent Pricing', desc: 'No hidden costs, ever.' },
              { icon: Users, title: 'Premium Support', desc: '24/7 dedicated assistance.' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-3xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrustedDealers;