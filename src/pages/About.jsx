import React, { useState } from 'react';
import { 
  HeartHandshake, ShieldCheck, Zap, Car, Landmark, 
  Wrench, ArrowRight, Sparkles, Target, Rocket, Award, ChevronRight, Play
} from 'lucide-react';

const statsData = [
  { label: 'Premium Vehicles Available', value: '500+', color: 'from-cyan-400 to-blue-500', icon: Car },
  { label: 'Years of Trusted Legacy', value: '10+', color: 'from-purple-400 to-fuchsia-500', icon: Award },
  { label: 'Delighted Global Customers', value: '15,000+', color: 'from-emerald-400 to-teal-500', icon: HeartHandshake },
  { label: 'Super Fast Loan Approvals', value: '98%', color: 'from-orange-400 to-amber-500', icon: Zap },
];

const servicesData = [
  {
    title: 'Premium Car Sales',
    description: 'Explore our wide collection of meticulously inspected, high-quality luxury and daily-drive vehicles tailored for you.',
    icon: Car,
    gradient: 'from-blue-600 to-cyan-500'
  },
  {
    title: 'Easy Financing',
    description: 'Get instant loan approvals with flexible EMIs, zero downpayment options, and highly competitive interest rates.',
    icon: Landmark,
    gradient: 'from-emerald-600 to-teal-500'
  },
  {
    title: 'Insurance Support',
    description: 'Secure your dream car with our comprehensive insurance plans offering absolute zero-dep and cashless claims.',
    icon: ShieldCheck,
    gradient: 'from-purple-600 to-pink-500'
  },
  {
    title: 'After-Sales Service',
    description: 'Experience peace of mind with our dedicated routine maintenance, 24/7 roadside assistance, and expert technical support.',
    icon: Wrench,
    gradient: 'from-orange-600 to-amber-500'
  }
];

const coreValues = [
  { icon: ShieldCheck, title: 'Unbreakable Trust', text: 'Thoroughly inspected vehicles and 100% transparent pricing with absolutely no hidden charges.', color: 'text-cyan-400' },
  { icon: Zap, title: 'Ultimate Convenience', text: 'Seamless paperwork, quick digital loan approvals, and doorstep test drive scheduling.', color: 'text-amber-400' },
  { icon: HeartHandshake, title: 'Lifetime Support', text: 'Dedicated after-sales service and proactive assistance for every single step of your ownership journey.', color: 'text-pink-400' },
];

const timelineData = [
  { year: '2014', title: 'The Ignition', desc: 'Started with a single passion hub to change how people perceive car buying.' },
  { year: '2018', title: 'Hyper Expansion', desc: 'Opened multiple state-of-the-art showrooms and crossed 5k milestones.' },
  { year: '2022', title: 'Digital Shift', desc: 'Launched fully interactive digital ecosystem for 100% contactless booking.' },
  { year: '2026', title: 'Market Leaders', desc: 'Crown-voted as the most customer-centric premium automobile dealer network.' },
];

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  return (
    /* 
      FORCE FULL SCREEN: W-screen + Left-1/2 + Translate-x-1/2 
      Ye line kisi bhi parent wrap ko bypass karke layout ko screen ke dono edges se chipka degi.
    */
    <div className="w-screen relative left-1/2 -translate-x-1/2 min-h-screen bg-white text-slate-800 font-sans selection:bg-cyan-500/30 overflow-x-hidden p-0 m-0 box-border">
      
      {/* AMBIENT BACKGROUND GLOWS */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-[30%] right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[180px] pointer-events-none" />

      {/* =========================================
          SECTION 1: HERO OVERVIEW (0% MARGIN)
      ========================================== */}
      <section className="w-full border-b border-slate-200 bg-white/50 backdrop-blur-md pt-36 pb-28 px-4 sm:px-6 lg:px-8">
        <div className="w-full space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-cyan-600 text-xs font-black tracking-widest uppercase">
            <Sparkles size={14} /> Driven by Excellence
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tighter leading-none w-full">
            Reshaping the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
              Future of Automobile
            </span> retail.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-4xl leading-relaxed">
            Zero gaps, zero filters, absolute edge-to-edge engineering. We design high-performance transactional layers for premium vehicle acquisition.
          </p>
        </div>
      </section>

      {/* =========================================
          SECTION 2: DYNAMIC FULL-WIDTH STATS BAR (NO GAPS)
      ========================================== */}
      <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-slate-200 bg-white">
        {statsData.map((stat, i) => (
          <div 
            key={i} 
            className="group relative overflow-hidden p-12 text-left flex flex-col justify-between border-b sm:border-b-0 border-r border-slate-200 last:border-r-0 transition-all duration-300"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            <div className="relative">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white border border-white/30">
                <stat.icon className="h-7 w-7" />
              </div>
              <span className="text-sm font-bold uppercase tracking-wider text-slate-500 group-hover:text-white/80 transition-colors">
                {stat.label}
              </span>
            </div>
            <h3 className={`relative text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r ${stat.color} mt-8 group-hover:text-white group-hover:bg-none`}>
              {stat.value}
            </h3>
          </div>
        ))}
      </section>

      {/* =========================================
          SECTION 3: ABOUT STORY (0% SIDE GAP SPLIT SCREEN)
      ========================================== */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-2 border-b border-slate-200">
        
        {/* LEFT COMPONENT: 100% Flush Image Block (Touches Screen Edge) */}
        <div className="w-full h-[500px] lg:h-auto min-h-[600px] relative bg-slate-100 m-0 p-0 overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Premium Hypercar Showroom" 
            className="w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-white/90" />
          
          {/* Floating HUD */}
          <div className="absolute bottom-12 left-12 right-12 bg-white/80 backdrop-blur-md border border-slate-200 p-8 rounded-2xl flex items-center justify-between shadow-2xl">
            <div>
              <p className="text-slate-900 font-black tracking-tight text-xl">Inside The Experience Center</p>
              <p className="text-xs text-slate-600">Virtual tour calibrated for elite buyers.</p>
            </div>
            <button className="h-14 w-14 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center transition-transform hover:scale-110 shadow-lg shadow-cyan-500/20">
              <Play fill="currentColor" size={20} className="ml-1" />
            </button>
          </div>
        </div>

        {/* RIGHT COMPONENT: Heavy Executive Text Panel */}
        <div className="w-full bg-white flex flex-col justify-center p-8 md:p-12 space-y-12 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-cyan-600">Our Paradigm</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Crafting frictionless journeys from acquisition to maintenance.
            </h2>
          </div>
          
          <p className="text-slate-600 text-lg leading-relaxed">
            We operate at the intersection of technological clarity and high-end automotive procurement. Every system we design is built to eradicate traditional dealership delays, hidden operational fees, and documentation friction.
          </p>

          {/* Core Interactive Switcher */}
          <div className="space-y-6">
            <div className="flex gap-4 border-b border-slate-200 pb-2">
              <button 
                onClick={() => setActiveTab('mission')}
                className={`pb-4 px-2 font-black text-sm uppercase tracking-wider transition-all relative ${
                  activeTab === 'mission' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Our Core Mission
                {activeTab === 'mission' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400 animate-pulse" />}
              </button>
              <button 
                onClick={() => setActiveTab('vision')}
                className={`pb-4 px-6 font-black text-sm uppercase tracking-wider transition-all relative ${
                  activeTab === 'vision' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Our Master Vision
                {activeTab === 'vision' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-purple-500 animate-pulse" />}
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 min-h-[140px] flex items-center">
              {activeTab === 'mission' ? (
                <div className="flex items-start gap-4">
                  <Target className="text-cyan-400 flex-shrink-0 mt-1" size={24} />
                  <p className="text-slate-700 font-medium leading-relaxed text-base">
                    "To completely revolutionize vehicle transactions globally through 100% transparent documentation, algorithmic pricing accuracy, and total delivery reliability."
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <Rocket className="text-purple-400 flex-shrink-0 mt-1" size={24} />
                  <p className="text-slate-700 font-medium leading-relaxed text-base">
                    "To scale our proprietary elite-dealership framework into a boundaryless luxury network renowned for uncompromised vehicle preservation and lifetime consumer advocacy."
                  </p>
                </div>
              )}
            </div>
          </div>

          <button className="inline-flex items-center gap-2 text-slate-900 font-black text-sm uppercase tracking-widest group bg-white border border-slate-200 px-8 py-5 rounded-xl hover:bg-slate-100 transition-colors w-fit">
            Explore Corporate Ecosystem 
            <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform text-cyan-400" />
          </button>
        </div>

      </section>

      {/* =========================================
          SECTION 4: CORE SERVICES GRID (SEAMLESS MATRIX)
      ========================================== */}
      <section className="w-full border-b border-slate-200">
        <div className="w-full bg-white py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
          <span className="text-xs font-black uppercase tracking-widest text-cyan-600">Capabilities</span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mt-2">Engineered Services Matrix</h2>
        </div>

        {/* 4 Column Seamless Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white">
          {servicesData.map((service, idx) => (
            <div 
              key={idx} 
              className="group relative overflow-hidden border-b md:border-b-0 border-r border-slate-200 last:border-r-0 p-12 md:p-16 transition-all duration-500 flex flex-col justify-between min-h-[420px]"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              <div className="relative space-y-8">
                <div className="w-16 h-16 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all duration-500">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 group-hover:text-white/80 text-base leading-relaxed transition-colors">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="relative pt-8 flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-500 group-hover:text-white transition-colors mt-auto">
                <span>Deploy Service</span>
                <ChevronRight size={16} className="text-slate-600 group-hover:text-white transition-colors" />
              </div>
              
            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          SECTION 5: SYSTEM INFRASTRUCTURE & TIMELINE
      ========================================== */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 bg-white border-b border-slate-200">
        
        {/* Left: System Governance */}
        <div className="lg:col-span-7 p-8 md:p-12 bg-slate-50/50 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-16">
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-purple-600">Operational Integrity</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Systemic Governance Values</h2>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {coreValues.map((value, idx) => (
              <div key={idx} className="flex gap-6 items-start group border-b border-slate-200 pb-8 last:border-none last:pb-0">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:border-slate-300 transition-colors">
                  <value.icon className={`w-6 h-6 ${value.color}`} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">{value.title}</h3>
                  <p className="text-slate-600 text-base leading-relaxed">{value.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Chronology Timeline */}
        <div className="lg:col-span-5 p-8 md:p-12 space-y-16 flex flex-col justify-center bg-white">
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-600">Chronology</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">The Vector Line</h2>
          </div>

          <div className="relative border-l-2 border-slate-200 space-y-12 pl-8 ml-2">
            {timelineData.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-slate-300 group-hover:border-cyan-400 transition-colors group-hover:scale-125 duration-300" />
                <span className="text-xs font-black text-cyan-600 uppercase tracking-widest">{item.year}</span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{item.title}</h3>
                <p className="text-slate-600 text-base mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* =========================================
          SECTION 6: ULTRA-WIDE FULL BLEED CTA
      ========================================== */}
      <section className="w-full bg-gradient-to-r from-cyan-50 via-blue-50 to-purple-50 py-28 px-4 sm:px-6 lg:px-8 text-left flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-full bg-cyan-500/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="space-y-4 max-w-4xl relative z-10">
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
            Let's secure your next <br />high-performance asset.
          </h2>
          <p className="text-slate-600 text-xl mt-4">
            Join thousands of collectors and daily operators who bypass typical dealership compromise.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto relative z-10">
          <button className="px-10 py-6 rounded-xl bg-slate-900 text-white font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-colors flex items-center justify-center gap-3 shadow-2xl whitespace-nowrap">
            Initialize Search <ChevronRight size={16} />
          </button>
          <button className="px-10 py-6 rounded-xl border border-slate-300 bg-white text-slate-700 font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-colors whitespace-nowrap">
            Connect With Advisor
          </button>
        </div>
      </section>

    </div>
  );
};

export default About;