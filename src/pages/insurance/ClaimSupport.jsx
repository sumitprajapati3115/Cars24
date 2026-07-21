import React, { useState } from 'react';
import { 
  Headset, LifeBuoy, PhoneCall, FileText, 
  Wrench, ShieldCheck, Clock, CheckCircle2, 
  AlertTriangle, Smartphone, MapPin, Camera, 
  Car, Star, ChevronDown, ChevronUp, Zap, 
  ArrowRight, Shield, HeartHandshake, UploadCloud
} from 'lucide-react';

/**
 * ==========================================
 * DATA CONFIGURATIONS
 * ==========================================
 */

const STATS = [
  { label: 'Claim Settlement Ratio', value: '98.5%', icon: ShieldCheck, bg: 'bg-indigo-100', color: 'text-indigo-600' },
  { label: 'Cashless Garages', value: '8,500+', icon: Wrench, bg: 'bg-violet-100', color: 'text-violet-600' },
  { label: 'Average Approval Time', value: '30 Mins', icon: Zap, bg: 'bg-purple-100', color: 'text-purple-600' },
  { label: '24/7 Claim Support', value: 'Available', icon: Headset, bg: 'bg-fuchsia-100', color: 'text-fuchsia-600' },
];

const SUPPORT_FEATURES = [
  { title: 'Dedicated Claims Manager', desc: 'A single point of contact assigned to you from claim filing to final settlement.', icon: HeartHandshake, color: 'text-rose-500', bg: 'bg-rose-50' },
  { title: 'Free Towing Assistance', desc: 'Accident? We will tow your car to the nearest cashless garage up to 50 kms for free.', icon: Car, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { title: 'Instant Video Inspection', desc: 'Skip the wait for a physical surveyor. Upload a video and get fast-track approvals.', icon: Camera, color: 'text-violet-500', bg: 'bg-violet-50' },
  { title: 'Live App Tracking', desc: 'Track your car’s repair status and claim approval stages live on your smartphone.', icon: Smartphone, color: 'text-fuchsia-500', bg: 'bg-fuchsia-50' },
];

const CLAIM_PROCESS = [
  { title: 'Intimate Claim', desc: 'Call our 24/7 toll-free number or use the app to report the incident immediately.', icon: PhoneCall },
  { title: 'Digital Survey', desc: 'Upload pictures/video of the damage for instant approval, or we send a surveyor.', icon: Camera },
  { title: 'Cashless Repair', desc: 'Drop the car at any of our 8,500+ network garages for high-quality repairs.', icon: Wrench },
  { title: 'Drive Away', desc: 'We settle the bill directly with the garage. Pay only your compulsory deductible.', icon: CheckCircle2 },
];

const DOCUMENTS_REQUIRED = [
  { name: 'Duly Filled Claim Form', mandatory: true },
  { name: 'Copy of RC (Registration Certificate)', mandatory: true },
  { name: 'Copy of Driving License', mandatory: true },
  { name: 'FIR Copy (In case of theft/third-party damage)', mandatory: false },
  { name: 'Cancelled Cheque (For Reimbursement claims)', mandatory: false },
];

const TESTIMONIALS = [
  { name: 'Ravi Verma', location: 'Pune', text: 'Had an accident at 2 AM. The helpline arranged a towing truck within 40 minutes. The dedicated manager handled everything while I was resting at home.', rating: 5 },
  { name: 'Anita Desai', location: 'Ahmedabad', text: 'The video inspection feature is magic! I uploaded the video of the dent, and the claim was approved before I even reached the garage.', rating: 5 },
  { name: 'Karan Malhotra', location: 'Delhi', text: 'Settlement was fully cashless. I just paid the standard ₹1,000 file charge and got my car back in 3 days perfectly repaired.', rating: 4 },
];

const FAQS = [
  { q: 'What is the time limit to file a claim?', a: 'You should intimate the insurance company within 24-48 hours of the accident or theft. Delaying the intimation without a valid reason might lead to claim rejection.' },
  { q: 'What is a Cashless Claim?', a: 'In a cashless claim, you repair your car at our network garage. We directly pay the garage for the approved repair costs. You only pay the compulsory deductible and depreciation (if applicable).' },
  { q: 'What if I repair my car at a non-network garage?', a: 'You can still claim it! This is called a Reimbursement Claim. You will have to pay the garage from your pocket first, and then submit the original bills to us for reimbursement.' },
  { q: 'Do I lose my NCB if I make a small claim?', a: 'Yes, standard policies reset your No Claim Bonus (NCB) to zero if you make a claim. Unless you have an "NCB Protect" add-on, it is sometimes better to pay for very minor scratches yourself.' },
];

/**
 * ==========================================
 * SUB-COMPONENTS
 * ==========================================
 */

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-indigo-100 rounded-2xl mb-4 overflow-hidden bg-white transition-all duration-300 hover:border-indigo-300 shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
      >
        <span className="font-semibold text-lg text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="text-indigo-600" /> : <ChevronDown className="text-slate-400" />}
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

const ClaimSupport = () => {
  const [activeTab, setActiveTab] = useState('register'); // 'register' or 'track'

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-200 selection:text-indigo-900">
      
      {/* 1. HERO SECTION (Soothing & Urgent) */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-slate-900">
        {/* Gradients to keep it premium but serious */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-violet-900 z-0"></div>
        <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-indigo-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Copy */}
            <div className="space-y-6 text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                <AlertTriangle className="w-4 h-4 animate-pulse" />
                <span className="text-sm font-bold tracking-wide uppercase">Emergency Support</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                Don't Panic. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
                  We've Got You.
                </span>
              </h1>
              <p className="text-lg text-indigo-100 max-w-xl leading-relaxed">
                Whether it's a minor dent or a major accident, our claims team is standing by 24/7 to help you get back on the road safely.
              </p>
              
              <div className="pt-6">
                <p className="text-sm text-indigo-200 mb-3 uppercase tracking-wider font-semibold">Toll-Free Helpline (24x7)</p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-white text-indigo-900 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                    <PhoneCall className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-black tracking-wider">1800-258-5956</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Form (Register or Track) */}
            <div className="bg-white rounded-[2rem] shadow-2xl p-8 relative">
              <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
                <button 
                  onClick={() => setActiveTab('register')}
                  className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'register' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <FileText className="w-4 h-4" /> Register Claim
                </button>
                <button 
                  onClick={() => setActiveTab('track')}
                  className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'track' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <MapPin className="w-4 h-4" /> Track Claim
                </button>
              </div>

              {activeTab === 'register' ? (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-2xl font-black text-slate-900 mb-2">File a New Claim</h3>
                  <p className="text-slate-500 text-sm mb-6">Enter details to initiate your cashless claim process.</p>
                  <div>
                    <label className="block text-slate-700 text-sm font-medium mb-2">Policy Number or Vehicle Number</label>
                    <input type="text" placeholder="e.g. MH 01 AB 1234" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-sm font-medium mb-2">Registered Mobile Number</label>
                    <input type="tel" placeholder="10-digit mobile number" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
                  </div>
                  <button className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-black text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all flex justify-center items-center gap-2">
                    Send OTP <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Track Claim Status</h3>
                  <p className="text-slate-500 text-sm mb-6">Know exactly where your car is in the repair process.</p>
                  <div>
                    <label className="block text-slate-700 text-sm font-medium mb-2">Claim Reference Number</label>
                    <input type="text" placeholder="e.g. CLM-987654321" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-violet-500 transition" />
                  </div>
                  <button className="w-full py-4 mt-2 rounded-xl bg-slate-900 text-white font-black text-lg hover:bg-slate-800 transform hover:-translate-y-1 transition-all flex justify-center items-center gap-2">
                    Track Now <MapPin className="w-5 h-5" />
                  </button>
                  <div className="mt-4 p-4 bg-indigo-50 rounded-xl flex items-start gap-3">
                    <LifeBuoy className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-indigo-900 leading-relaxed">Can't find your reference number? Check the SMS we sent you during claim registration.</p>
                  </div>
                </div>
              )}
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

      {/* 3. PREMIUM SUPPORT FEATURES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">We Handle the Stress for You</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Experience a completely frictionless claim journey with our premium assistance features designed for your peace of mind.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SUPPORT_FEATURES.map((feat, idx) => (
              <div key={idx} className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feat.bg} ${feat.color}`}>
                  <feat.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLAIM PROCESS TIMELINE */}
      <section className="py-24 bg-indigo-50 border-y border-indigo-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 mb-4">4 Steps to Get Back on the Road</h2>
            <p className="text-lg text-slate-600">Our process is fully transparent and lightning-fast.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-10 relative">
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-1 bg-indigo-200 z-0 border-dashed border-t-2 border-indigo-300"></div>
            
            {CLAIM_PROCESS.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-indigo-100 shadow-lg flex items-center justify-center mb-6 group-hover:border-indigo-500 group-hover:scale-110 transition-all duration-300 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shadow-md">
                    {idx + 1}
                  </div>
                  <step.icon className="w-10 h-10 text-indigo-500" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DOCUMENTS REQUIRED & COMPARISON */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Checklist */}
            <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen opacity-20 filter blur-3xl"></div>
              
              <h3 className="text-3xl font-black mb-2 relative z-10">Keep These Ready</h3>
              <p className="text-indigo-200 mb-8 relative z-10">Having these documents handy speeds up your approval by 50%.</p>
              
              <div className="space-y-4 relative z-10">
                {DOCUMENTS_REQUIRED.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-indigo-300" />
                      <span className="font-medium">{doc.name}</span>
                    </div>
                    {doc.mandatory ? (
                      <span className="text-xs font-bold bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full border border-rose-500/30">Mandatory</span>
                    ) : (
                      <span className="text-xs font-bold bg-slate-500/30 text-slate-300 px-3 py-1 rounded-full">Optional</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-2xl bg-indigo-600/30 border border-indigo-500/50 flex gap-4">
                <UploadCloud className="w-8 h-8 text-indigo-300 flex-shrink-0" />
                <p className="text-sm text-indigo-100">You don't need physical copies. Just click pictures and upload them directly via our mobile app.</p>
              </div>
            </div>

            {/* Cashless vs Reimbursement */}
            <div>
              <h3 className="text-3xl font-black text-slate-900 mb-8">Cashless vs Reimbursement</h3>
              <div className="space-y-6">
                <div className="p-8 rounded-3xl border-2 border-indigo-600 bg-indigo-50/50 relative">
                  <div className="absolute -top-4 left-8 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full">Recommended</div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2"><Wrench className="text-indigo-600 w-5 h-5" /> Cashless Claim</h4>
                  <ul className="space-y-2 text-slate-600 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Visit any of our 8,500+ network garages.</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Zero out-of-pocket expenses for approved repairs.</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Fastest approval and delivery times.</li>
                  </ul>
                </div>
                
                <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:border-slate-300 transition-colors">
                  <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2"><FileText className="text-slate-500 w-5 h-5" /> Reimbursement Claim</h4>
                  <ul className="space-y-2 text-slate-600 text-sm">
                    <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-500"/> Visit any garage of your choice outside our network.</li>
                    <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-500"/> Pay from your pocket first, collect original bills.</li>
                    <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-500"/> Submit bills to us. Amount credited in 7-10 days.</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Don't take our word for it</h2>
            <p className="text-lg text-slate-600">See how we stood by our customers when they needed us the most.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                <div className="text-6xl text-indigo-100 absolute top-4 left-6 font-serif leading-none">"</div>
                <div className="relative z-10 pt-4">
                  <div className="flex text-amber-400 gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-slate-700 italic mb-8 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-700 font-black text-lg border border-indigo-200">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{review.name}</h4>
                      <p className="text-xs text-slate-500">{review.location} • Settled Claim</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Clear your doubts regarding the claim settlement process.</p>
          </div>
          <div>
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOOTER CTA */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 text-center px-6 border-t-[8px] border-indigo-500">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-6">Need Immediate Assistance?</h2>
          <p className="text-indigo-200 text-xl mb-10">Our experts are available round the clock. Don't hesitate to reach out if you are stuck.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 rounded-xl bg-white text-indigo-900 font-black text-lg hover:bg-indigo-50 hover:shadow-xl transform hover:-translate-y-1 transition flex justify-center items-center gap-2">
              <PhoneCall className="w-5 h-5" /> Call 1800-258-5956
            </button>
            <button className="px-8 py-4 rounded-xl bg-indigo-800/50 border border-indigo-500 text-white font-bold text-lg hover:bg-indigo-700 transition flex justify-center items-center gap-2">
              Find Nearest Garage
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ClaimSupport;