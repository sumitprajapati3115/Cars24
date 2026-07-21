import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, Gauge, Bolt, Sparkles, DollarSign, ArrowRight, 
  CheckCircle2, XCircle, ChevronDown, Info, Car, Ruler, 
  Settings, Music, Smartphone, Shield, Zap, RefreshCw, 
  ThumbsUp, ThumbsDown, Calculator, Calendar
} from 'lucide-react';

// ==========================================
// 1. COMPREHENSIVE MOCK DATABASE
// ==========================================
const CAR_DATABASE = {
  'creta': {
    id: 'creta',
    name: 'Hyundai Creta',
    brand: 'Hyundai',
    image: 'https://images.unsplash.com/photo-1616422285623-14ff0164858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: { display: '₹11.0 - 20.15 Lakh', base: 1100000 },
    rating: 4.5,
    quickSpecs: {
      mileage: '17.4 - 21.8 kmpl',
      engine: '1493 - 1497 cc',
      transmission: 'Manual / Automatic',
      fuelType: 'Petrol / Diesel',
      safety: '6 Airbags Standard',
    },
    pros: ['Refined and punchy engine options', 'Feature-rich interior with panoramic sunroof', 'Comfortable ride quality'],
    cons: ['Polarizing exterior design', 'No wireless Apple CarPlay/Android Auto on top trims'],
    specs: {
      engine: {
        displacement: '1497 cc',
        maxPower: '113.18 bhp @ 6300 rpm',
        maxTorque: '143.8 Nm @ 4500 rpm',
        cylinders: '4',
        turboCharger: 'Available on SX(O)'
      },
      dimensions: {
        length: '4330 mm',
        width: '1790 mm',
        height: '1635 mm',
        wheelbase: '2610 mm',
        groundClearance: '190 mm',
        bootSpace: '433 Liters'
      },
      features: {
        sunroof: 'Panoramic',
        touchscreen: '10.25 inch',
        speakers: 'Bose Premium (8 Speakers)',
        climateControl: 'Automatic Dual Zone',
        seats: 'Ventilated Front Seats'
      },
      safety: {
        ncap: '3-Star Global NCAP (Previous Gen)',
        airbags: '6',
        abs: 'Yes with EBD',
        adas: 'Level 2 (Top Trim)',
        camera: '360-degree'
      }
    }
  },
  'seltos': {
    id: 'seltos',
    name: 'Kia Seltos',
    brand: 'Kia',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: { display: '₹10.9 - 20.30 Lakh', base: 1090000 },
    rating: 4.6,
    quickSpecs: {
      mileage: '17.0 - 20.7 kmpl',
      engine: '1493 - 1498 cc',
      transmission: 'Manual / Automatic (iMT, DCT, IVT)',
      fuelType: 'Petrol / Diesel',
      safety: '6 Airbags Standard',
    },
    pros: ['Stunning, aggressive design', 'Segment-first features (Dual Screen display)', 'Excellent driving dynamics (DCT)'],
    cons: ['Stiff ride quality at low speeds', 'Rear seat headroom is tight for tall passengers'],
    specs: {
      engine: {
        displacement: '1498 cc (Turbo)',
        maxPower: '157.81 bhp @ 5500 rpm',
        maxTorque: '253 Nm @ 1500-3500 rpm',
        cylinders: '4',
        turboCharger: 'Yes'
      },
      dimensions: {
        length: '4365 mm',
        width: '1800 mm',
        height: '1645 mm',
        wheelbase: '2610 mm',
        groundClearance: '190 mm',
        bootSpace: '433 Liters'
      },
      features: {
        sunroof: 'Panoramic',
        touchscreen: '10.25 inch Dual Display',
        speakers: 'Bose Premium (8 Speakers)',
        climateControl: 'Automatic Dual Zone',
        seats: 'Ventilated Front Seats'
      },
      safety: {
        ncap: '3-Star Global NCAP (Previous Gen)',
        airbags: '6',
        abs: 'Yes with EBD',
        adas: 'Level 2 (Top Trim)',
        camera: '360-degree with Blind View Monitor'
      }
    }
  },
  'grand-vitara': {
    id: 'grand-vitara',
    name: 'Grand Vitara',
    brand: 'Maruti Suzuki',
    image: 'https://images.unsplash.com/photo-1669023414162-8b0573b9c6b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: { display: '₹10.7 - 19.99 Lakh', base: 1070000 },
    rating: 4.3,
    quickSpecs: {
      mileage: '21.11 - 27.97 kmpl',
      engine: '1490 cc',
      transmission: 'Manual / Automatic (e-CVT)',
      fuelType: 'Petrol Strong Hybrid',
      safety: 'Up to 6 Airbags',
    },
    pros: ['Incredible fuel efficiency (Strong Hybrid)', 'Available with All-Wheel Drive (AWD)', 'Maruti reliable service network'],
    cons: ['Sluggish performance compared to turbo rivals', 'Boot space severely compromised in hybrid variant'],
    specs: {
      engine: {
        displacement: '1490 cc (Strong Hybrid)',
        maxPower: '91.18 bhp @ 5500 rpm',
        maxTorque: '122 Nm @ 4400-4800 rpm',
        cylinders: '3',
        turboCharger: 'No (Electric Motor Assist)'
      },
      dimensions: {
        length: '4345 mm',
        width: '1795 mm',
        height: '1645 mm',
        wheelbase: '2600 mm',
        groundClearance: '210 mm',
        bootSpace: '265 Liters (Hybrid)'
      },
      features: {
        sunroof: 'Panoramic',
        touchscreen: '9.0 inch SmartPlay Pro+',
        speakers: 'Arkamys Sound System',
        climateControl: 'Automatic',
        seats: 'Ventilated Front Seats'
      },
      safety: {
        ncap: 'Not Tested (Built on Global C Platform)',
        airbags: '6',
        abs: 'Yes with EBD',
        adas: 'No',
        camera: '360-degree'
      }
    }
  }
};

const DEFAULT_CAR_IMAGE = 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80';
const ALL_CAR_IDS = Object.keys(CAR_DATABASE);

// ==========================================
// 2. MAIN COMPONENT
// ==========================================
const CompareCars = () => {
  // State for which cars are currently being compared (max 3)
  const [selectedCars, setSelectedCars] = useState(['creta', 'seltos']);
  
  // State for the active specification tab
  const [activeTab, setActiveTab] = useState('engine');
  
  // State for EMI Calculator
  const [loanAmount, setLoanAmount] = useState(800000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(5);

  // EMI Calculation Logic
  const emiResult = useMemo(() => {
    const p = loanAmount;
    const r = interestRate / 12 / 100;
    const n = loanTenure * 12;
    if (p === 0 || r === 0 || n === 0) return 0;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  }, [loanAmount, interestRate, loanTenure]);

  // Handle adding/removing cars from comparison
  const toggleCarSelection = (carId) => {
    if (selectedCars.includes(carId)) {
      if (selectedCars.length > 2) {
        setSelectedCars(selectedCars.filter(id => id !== carId));
      } else {
        alert("You must compare at least 2 cars.");
      }
    } else {
      if (selectedCars.length < 3) {
        setSelectedCars([...selectedCars, carId]);
      } else {
        alert("You can compare a maximum of 3 cars at a time.");
      }
    }
  };

  const currentCars = selectedCars.map(id => CAR_DATABASE[id]);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">

      <main className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8 py-12">
        
        {/* --- HERO SECTION --- */}
        <section className="mb-10 rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-slate-800 p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Car size={300} color="white" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold tracking-wider text-xs uppercase mb-6 border border-cyan-500/30">
                Ultimate Showdown
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
                Find the perfect <span className="text-cyan-400">match</span> for your garage.
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
                Don't just guess. Compare up to 3 cars side-by-side across 50+ parameters including detailed engine specs, dimensions, real-world pros & cons, and EMI structures.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 flex flex-col items-center justify-center min-w-[200px]">
              <div className="text-5xl font-black text-cyan-400 mb-2">{selectedCars.length}</div>
              <div className="text-slate-300 font-medium uppercase tracking-wider text-sm">Cars Selected</div>
            </div>
          </div>
        </section>

        {/* --- CAR SELECTION TOOLBAR --- */}
        <section className="mb-10">
          <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-200">
            <span className="text-slate-500 font-semibold px-4">Available for comparison:</span>
            {ALL_CAR_IDS.map(id => {
              const isSelected = selectedCars.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => toggleCarSelection(id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    isSelected 
                      ? 'bg-slate-900 text-white shadow-md' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {isSelected ? <CheckCircle2 size={18} className="text-cyan-400" /> : <Car size={18} />}
                  {CAR_DATABASE[id].name}
                </button>
              );
            })}
          </div>
        </section>

        {/* --- QUICK OVERVIEW CARDS --- */}
        <section className={`grid gap-6 mb-16 ${
            selectedCars.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
          }`}>
          {currentCars.map((car) => (
            <div key={car.id} className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="h-56 bg-slate-200 relative overflow-hidden">
                <img src={car.image || DEFAULT_CAR_IMAGE} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-wider border border-white/30">
                    {car.brand}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">{car.name}</h3>
                    <div className="flex items-center gap-1 mt-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < Math.floor(car.rating) ? 'fill-current' : 'text-slate-300 fill-current'}`} viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-slate-500 text-sm font-medium ml-1">({car.rating})</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-cyan-600">{car.price.display}</div>
                    <div className="text-xs text-slate-400">Ex-showroom</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      <Gauge size={14} className="text-cyan-500" /> Mileage
                    </div>
                    <div className="font-bold text-slate-900 text-sm">{car.quickSpecs.mileage}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      <Bolt size={14} className="text-amber-500" /> Engine
                    </div>
                    <div className="font-bold text-slate-900 text-sm">{car.quickSpecs.engine}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      <Zap size={14} className="text-purple-500" /> Transmission
                    </div>
                    <div className="font-bold text-slate-900 text-sm truncate" title={car.quickSpecs.transmission}>{car.quickSpecs.transmission}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      <ShieldCheck size={14} className="text-emerald-500" /> Safety
                    </div>
                    <div className="font-bold text-slate-900 text-sm truncate">{car.quickSpecs.safety}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* --- DEEP DIVE TABS --- */}
        <section className="mb-16 bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50/50 p-2">
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start p-4">
              {[
                { id: 'engine', label: 'Engine & Performance', icon: <Settings size={18} /> },
                { id: 'dimensions', label: 'Dimensions & Capacity', icon: <Ruler size={18} /> },
                { id: 'features', label: 'Key Features', icon: <Sparkles size={18} /> },
                { id: 'safety', label: 'Safety & Tech', icon: <Shield size={18} /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-0 overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Sticky Table Header for Cars */}
              <div className="grid grid-cols-[300px_1fr] bg-slate-100 border-b border-slate-200 sticky top-0 z-10">
                <div className="p-6 font-bold text-slate-500 uppercase tracking-wider flex items-center">
                  Specifications
                </div>
                <div className={`grid ${selectedCars.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} divide-x divide-slate-200`}>
                  {currentCars.map(car => (
                    <div key={`header-${car.id}`} className="p-6 text-center">
                      <h4 className="text-xl font-black text-slate-900">{car.name}</h4>
                      <p className="text-cyan-600 font-bold text-sm mt-1">{car.price.display}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Table Body based on Active Tab */}
              <div className="divide-y divide-slate-100">
                {Object.keys(currentCars[0].specs[activeTab]).map((specKey) => (
                  <div key={specKey} className="grid grid-cols-[300px_1fr] hover:bg-slate-50 transition-colors">
                    <div className="p-6 border-r border-slate-100 flex items-center">
                      <span className="font-semibold text-slate-700 capitalize">
                        {specKey.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </div>
                    <div className={`grid ${selectedCars.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} divide-x divide-slate-100`}>
                      {currentCars.map(car => (
                        <div key={`${car.id}-${specKey}`} className="p-6 flex items-center justify-center text-center">
                          <span className="text-slate-600 font-medium">{car.specs[activeTab][specKey]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- PROS AND CONS SECTION --- */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-black text-slate-900">Expert Verdict</h3>
            <p className="text-slate-500 mt-2">What we love and what could be better.</p>
          </div>
          
          <div className={`grid gap-8 ${selectedCars.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 lg:grid-cols-3'}`}>
            {currentCars.map((car) => (
              <div key={`review-${car.id}`} className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-lg">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6 mb-6">
                  <img src={car.image || DEFAULT_CAR_IMAGE} alt={car.name} className="w-16 h-16 rounded-full object-cover shadow-md" />
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">{car.name}</h4>
                    <span className="text-sm font-semibold text-cyan-600">Review Summary</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h5 className="flex items-center gap-2 text-emerald-600 font-bold mb-3 uppercase text-sm tracking-wider">
                      <ThumbsUp size={18} /> Things we like
                    </h5>
                    <ul className="space-y-3">
                      {car.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                          <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <h5 className="flex items-center gap-2 text-rose-600 font-bold mb-3 uppercase text-sm tracking-wider">
                      <ThumbsDown size={18} /> Things we don't
                    </h5>
                    <ul className="space-y-3">
                      {car.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                          <XCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- EMI CALCULATOR SECTION --- */}
        <section className="mb-16 bg-slate-900 rounded-[2.5rem] p-1 shadow-2xl">
          <div className="bg-white rounded-[2.4rem] p-8 lg:p-12">
            <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-cyan-100 text-cyan-600 p-2 rounded-xl">
                    <Calculator size={24} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900">Plan Your Finances</h3>
                </div>
                <p className="text-slate-500 mb-8 max-w-xl">Adjust the sliders below to calculate your estimated monthly EMI based on standard banking rates.</p>

                <div className="space-y-8">
                  {/* Loan Amount Slider */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-bold text-slate-700">Loan Amount</label>
                      <span className="font-black text-cyan-600 text-lg">₹{(loanAmount / 100000).toFixed(2)} Lakh</span>
                    </div>
                    <input 
                      type="range" 
                      min="100000" max="2500000" step="50000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                  </div>

                  {/* Interest Rate Slider */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-bold text-slate-700">Interest Rate</label>
                      <span className="font-black text-cyan-600 text-lg">{interestRate}% p.a.</span>
                    </div>
                    <input 
                      type="range" 
                      min="6" max="15" step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                  </div>

                  {/* Tenure Slider */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-bold text-slate-700">Loan Tenure</label>
                      <span className="font-black text-cyan-600 text-lg">{loanTenure} Years</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" max="7" step="1"
                      value={loanTenure}
                      onChange={(e) => setLoanTenure(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                  </div>
                </div>
              </div>

              {/* EMI Result Card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-center text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Calendar size={150} />
                </div>
                <div className="relative z-10">
                  <p className="text-cyan-400 font-bold uppercase tracking-widest text-sm mb-4">Estimated EMI</p>
                  <h4 className="text-5xl font-black mb-2">
                    ₹{emiResult.toLocaleString('en-IN')}
                  </h4>
                  <p className="text-slate-400 text-sm mb-8">per month</p>
                  
                  <div className="space-y-3 pt-6 border-t border-white/10 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Total Principal</span>
                      <span className="font-semibold text-white">₹{loanAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Total Interest</span>
                      <span className="font-semibold text-white">₹{((emiResult * loanTenure * 12) - loanAmount).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-white/10 mt-3">
                      <span className="text-slate-300 font-bold">Total Payable</span>
                      <span className="font-bold text-cyan-400">₹{(emiResult * loanTenure * 12).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <button className="w-full mt-8 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-4 rounded-xl transition-colors">
                    Apply for Auto Loan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CALL TO ACTION FOOTER --- */}
        <section className="bg-cyan-500 rounded-[2.5rem] p-12 text-center shadow-xl relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 opacity-20">
            <RefreshCw size={200} className="text-slate-900" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black text-slate-900 mb-6">Still can't make up your mind?</h2>
            <p className="text-slate-800 text-lg mb-8 font-medium">
              Book a test drive for both cars or consult with our automotive experts to find the exact match for your lifestyle and budget.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-slate-900 text-white font-bold px-8 py-4 rounded-full hover:bg-slate-800 transition-colors shadow-lg flex items-center justify-center gap-2">
                Book Test Drives <ArrowRight size={20} />
              </button>
              <button className="bg-white text-slate-900 font-bold px-8 py-4 rounded-full hover:bg-slate-50 transition-colors shadow-lg flex items-center justify-center gap-2 border border-slate-200">
                Talk to an Expert
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default CompareCars;