import React, { useState } from 'react';
import { 
  MapPin, Search, Clock, ShieldCheck, 
  Star, Phone, Navigation, Car, Filter,
  CheckCircle2, Map
} from 'lucide-react';

/**
 * ==========================================
 * DUMMY DATA
 * ==========================================
 */
const DEALERS_DATA = [
  { 
    id: 1,
    name: 'City Auto Hub', 
    location: 'Andheri West, Mumbai', 
    address: 'Plot 45, Link Road, Andheri West',
    rating: 4.8, 
    reviews: 342,
    open: '9:00 AM - 8:00 PM',
    distance: '2.4 km',
    brands: ['Hyundai', 'Kia'],
    verified: true,
    status: 'open'
  },
  { 
    id: 2,
    name: 'Prestige Motors', 
    location: 'Koramangala, Bangalore', 
    address: '100ft Road, near Sony World Signal',
    rating: 4.7, 
    reviews: 218,
    open: '10:00 AM - 8:00 PM',
    distance: '3.1 km',
    brands: ['Honda', 'Toyota'],
    verified: true,
    status: 'open'
  },
  { 
    id: 3,
    name: 'DriveSmart Dealers', 
    location: 'Powai, Mumbai', 
    address: 'Hiranandani Gardens, Powai',
    rating: 4.6, 
    reviews: 156,
    open: '9:00 AM - 7:00 PM',
    distance: '5.6 km',
    brands: ['Tata', 'Mahindra'],
    verified: true,
    status: 'closing_soon'
  },
  { 
    id: 4,
    name: 'Elite Auto Gallery', 
    location: 'Vasant Kunj, Delhi', 
    address: 'Nelson Mandela Marg',
    rating: 4.9, 
    reviews: 512,
    open: '10:00 AM - 9:00 PM',
    distance: '1.2 km',
    brands: ['BMW', 'Audi', 'Mercedes'],
    verified: true,
    status: 'open'
  },
  { 
    id: 5,
    name: 'Metro Car Bazaar', 
    location: 'Salt Lake, Kolkata', 
    address: 'Sector 5, Electronics Complex',
    rating: 4.4, 
    reviews: 89,
    open: '10:00 AM - 6:00 PM',
    distance: '8.4 km',
    brands: ['Maruti Suzuki', 'Renault'],
    verified: false,
    status: 'closed'
  }
];

/**
 * ==========================================
 * MAIN COMPONENT
 * ==========================================
 */
const MapView = ({ dealers }) => {
  return (
    <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
      <div className="bg-slate-900 text-white py-4 px-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Map View</h2>
          <p className="text-sm text-slate-300">Explore dealer locations on the interactive map.</p>
        </div>
        <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">{dealers.length} locations</div>
      </div>
      <div className="relative bg-slate-100 h-[420px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(13,110,253,0.12),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.14),_transparent_35%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25" />
        <div className="absolute inset-0 bg-slate-900/10" />
        {dealers.map((dealer, idx) => (
          <div
            key={dealer.id}
            className={`absolute rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl p-4 text-slate-900 w-64 ${['top-10 left-10', 'top-24 right-14', 'bottom-16 left-20', 'bottom-24 right-28', 'top-1/2 left-1/2 -translate-x-1/2'] [idx]}`}
            style={{ zIndex: 30 + idx }}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">{dealer.distance}</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 rounded-full px-2 py-1">{dealer.rating} ★</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">{dealer.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{dealer.location}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-3 p-6 bg-white">
        {dealers.map((dealer) => (
          <div key={dealer.id} className="rounded-3xl border border-slate-200 p-4 hover:border-cyan-200 transition-all">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="font-semibold text-slate-900">{dealer.name}</h4>
                <p className="text-sm text-slate-500">{dealer.location}</p>
              </div>
              <span className="text-sm text-slate-600">{dealer.distance}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FindDealers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'map'

  // Search Filter Logic
  const filteredDealers = DEALERS_DATA.filter(dealer => 
    dealer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dealer.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dealer.brands.some(brand => brand.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-cyan-100 selection:text-cyan-900 pb-20">
      
      {/* 1. HERO & SEARCH SECTION */}
      <section className="bg-slate-900 text-white pt-20 pb-28 px-6 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Locate Certified <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Car Dealers</span> Near You
            </h1>
            <p className="text-slate-400 text-lg mb-10">
              Browse through our network of top-rated, verified partners to buy, sell, or service your vehicle with complete peace of mind.
            </p>
          </div>

          {/* Search Box */}
          <div className="bg-white p-3 rounded-[2rem] shadow-2xl flex flex-col md:flex-row gap-3 max-w-4xl">
            <div className="flex-1 relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by city, dealer name or brand (e.g. Mumbai, Tata)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-3xl py-4 pl-14 pr-6 text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
              />
            </div>
            <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-3xl font-bold flex items-center justify-center gap-2 transition-colors md:w-auto w-full">
              <MapPin className="w-5 h-5" />
              Detect Location
            </button>
          </div>
        </div>
      </section>

      {/* 2. RESULTS SECTION */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* Toolbar */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <span className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm font-bold">
              {filteredDealers.length}
            </span>
            Dealers found
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('list')}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'list' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Filter className="w-4 h-4" /> List View
            </button>
            <button 
              onClick={() => setActiveTab('map')}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'map' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Map className="w-4 h-4" /> Map View
            </button>
          </div>
        </div>

        {/* Dealer Grid */}
        {filteredDealers.length > 0 ? (
          activeTab === 'list' ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredDealers.map((dealer) => (
                <article 
                  key={dealer.id} 
                  className="group flex flex-col bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all duration-300 overflow-hidden"
                >
                {/* Card Header Pattern */}
                <div className="h-16 w-full bg-slate-50 relative border-b border-slate-100 flex items-center px-6 justify-between">
                  <div className="flex gap-2">
                    {dealer.brands.map((brand, i) => (
                      <span key={i} className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded-md">
                        {brand}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-slate-400">{dealer.distance}</span>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  {/* Title & Rating */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                        {dealer.name}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1 flex items-start gap-1">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        {dealer.address}
                      </p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg font-bold text-sm">
                        {dealer.rating} <Star className="w-3.5 h-3.5 fill-emerald-700" />
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 font-medium">{dealer.reviews} reviews</span>
                    </div>
                  </div>

                  {/* Info List */}
                  <div className="space-y-3 text-sm text-slate-600 mb-6 flex-grow">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>
                        Open: <span className="font-medium text-slate-800">{dealer.open}</span>
                      </span>
                      {dealer.status === 'open' && <span className="w-2 h-2 rounded-full bg-emerald-500 ml-auto"></span>}
                      {dealer.status === 'closing_soon' && <span className="w-2 h-2 rounded-full bg-amber-500 ml-auto"></span>}
                      {dealer.status === 'closed' && <span className="w-2 h-2 rounded-full bg-rose-500 ml-auto"></span>}
                    </div>
                    
                    {dealer.verified ? (
                      <div className="flex items-center gap-3 text-emerald-600 font-medium">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Verified Partner</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 text-slate-500">
                        <CheckCircle2 className="w-4 h-4 text-slate-300" />
                        <span>Standard Dealer</span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <button className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-50 hover:bg-cyan-100 text-cyan-700 py-3 text-sm font-bold transition-colors">
                      <Phone className="w-4 h-4" /> Call
                    </button>
                    <button className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white py-3 text-sm font-bold transition-colors shadow-md shadow-slate-900/10">
                      <Navigation className="w-4 h-4" /> Directions
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          ) : (
            <MapView dealers={filteredDealers} />
          )
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Car className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No dealers found</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              We couldn't find any dealers matching "{searchTerm}". Try adjusting your search or detecting your current location.
            </p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-6 text-cyan-600 font-bold hover:text-cyan-700 underline underline-offset-4"
            >
              Clear search filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default FindDealers;