﻿import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FaGasPump, FaRoad, FaCog, FaShieldAlt, FaMapMarkerAlt, FaCheckCircle,
  FaHeart, FaRegHeart, FaExchangeAlt, FaChevronDown, FaChevronUp, 
  FaChevronLeft, FaChevronRight, FaSearch, FaFilter, FaTimes, 
  FaList, FaThLarge, FaStar, FaInfoCircle, FaRegCalendarAlt, FaHistory
} from 'react-icons/fa';
import { INVENTORY, FILTER_DATA } from '../../src/components/common/inventory.js';

// ==========================================
// 2. REUSABLE COMPONENTS
// ==========================================

// --- Car Card Component (Complex with Image Slider) ---
const CarCard = ({ car, viewMode, onCompare, isCompared, onWishlist, isWishlisted }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  let slideInterval = useRef(null);

  const startSlider = () => {
    setIsHovered(true);
    if (car.images.length > 1) {
      slideInterval.current = setInterval(() => {
        setCurrentImg((prev) => (prev + 1) % car.images.length);
      }, 1500);
    }
  };

  const stopSlider = () => {
    setIsHovered(false);
    clearInterval(slideInterval.current);
    setCurrentImg(0);
  };

  if (viewMode === 'list') {
    return (
      <article className="fade-in-up flex flex-col sm:flex-row gap-6 p-4 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300">
        <div 
          className="relative w-full sm:w-[280px] h-[200px] rounded-xl overflow-hidden cursor-pointer"
          onMouseEnter={startSlider}
          onMouseLeave={stopSlider}
        >
          <img src={car.images[currentImg]} alt={car.model} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
          {car.assured && (
            <div className="absolute top-2 left-2 badge-assured text-white text-[10px] font-bold px-2 py-1 rounded shadow flex items-center gap-1">
              <FaShieldAlt /> ASSURED
            </div>
          )}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
            {car.images.map((_, idx) => (
              <div key={idx} className={`h-1 rounded-full transition-all ${idx === currentImg ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`} />
            ))}
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{car.year} {car.make} {car.model}</h3>
                <p className="text-sm text-slate-500 mt-1 flex items-center gap-1"><FaMapMarkerAlt /> {car.city} • {car.rto}</p>
              </div>
              <button onClick={() => onWishlist(car.id)} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 text-slate-400 hover:text-red-500 transition">
                {isWishlisted ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="spec-pill"><FaRoad /> {car.kms.toLocaleString()} km</span>
              <span className="spec-pill"><FaGasPump /> {car.fuel}</span>
              <span className="spec-pill"><FaCog /> {car.transmission}</span>
              <span className="spec-pill"><FaCheckCircle /> {car.owner}</span>
            </div>
            <p className="text-xs text-slate-400 mt-3 flex items-center gap-1"><FaHistory /> {car.history}</p>
          </div>
          <div className="flex items-end justify-between mt-4 pt-4 border-t border-slate-100">
            <div>
              <p className="text-2xl font-black text-slate-900">{car.price}</p>
              <p className="text-sm font-semibold text-blue-600">EMI from ₹{car.emi.toLocaleString()}/m</p>
            </div>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-600 hover:text-blue-600">
                <input type="checkbox" checked={isCompared} onChange={() => onCompare(car)} className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                Compare
              </label>
              <Link to={`/cars/${car.id}`} className="btn-primary px-6 py-2 text-center">View Details</Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Grid View Return
  return (
    <article className="fade-in-up car-card-hover group relative overflow-hidden rounded-2xl border border-slate-200 bg-white cursor-pointer flex flex-col">
      <div 
        className="relative h-[220px] overflow-hidden bg-slate-100"
        onMouseEnter={startSlider}
        onMouseLeave={stopSlider}
      >
        <img src={car.images[currentImg]} alt={car.model} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {car.assured && (
          <div className="absolute top-3 left-3 badge-assured text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-md flex items-center gap-1">
            <FaShieldAlt size={10} /> ASSURED
          </div>
        )}
        <button 
          onClick={(e) => { e.stopPropagation(); onWishlist(car.id); }} 
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 shadow-sm transition"
        >
          {isWishlisted ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
        </button>
        {isHovered && car.images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
            {car.images.map((_, idx) => (
              <div key={idx} className={`h-1 rounded-full transition-all ${idx === currentImg ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`} />
            ))}
          </div>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {car.year} {car.make} {car.model}
          </h3>
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1 mt-1 mb-4">
            <FaMapMarkerAlt className="text-slate-400" /> {car.city} ({car.rto})
          </p>
          <div className="flex items-center gap-1.5 mb-4 text-[0.7rem] font-bold text-slate-600 border border-slate-100 rounded-lg p-1 bg-slate-50/50">
            <div className="flex-1 text-center border-r border-slate-200 py-1"><FaRoad className="inline mb-0.5 text-slate-400" /> {car.kms/1000}k km</div>
            <div className="flex-1 text-center border-r border-slate-200 py-1"><FaGasPump className="inline mb-0.5 text-slate-400" /> {car.fuel}</div>
            <div className="flex-1 text-center py-1"><FaCog className="inline mb-0.5 text-slate-400" /> {car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</div>
          </div>
          <div className="flex flex-wrap gap-1 mb-4">
             {car.features.slice(0,2).map(f => <span key={f} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{f}</span>)}
          </div>
        </div>
        <hr className="border-slate-100 mb-4" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-black text-slate-900 leading-none">{car.price}</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">EMI ₹{car.emi.toLocaleString()}/m</p>
          </div>
          <div className="relative z-10">
            <label className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-slate-50 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition group/check" title="Add to compare">
              <input 
                type="checkbox" 
                className="hidden" 
                checked={isCompared} 
                onChange={(e) => { e.stopPropagation(); onCompare(car); }} 
              />
              <FaExchangeAlt className={`transition ${isCompared ? 'text-blue-600' : 'text-slate-400 group-hover/check:text-blue-500'}`} />
            </label>
          </div>
        </div>
      </div>
      <Link to={`/cars/${car.id}`} className="absolute inset-0" aria-label={`View details for ${car.make} ${car.model}`} />
    </article>
  );
};

// --- Accordion for Sidebar ---
const FilterAccordion = ({ title, isOpenDefault = true, children }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);
  return (
    <div className="border-b border-slate-100 py-4 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex items-center justify-between text-sm font-bold text-slate-800 hover:text-blue-600 transition"
      >
        {title}
        {isOpen ? <FaChevronUp className="text-[10px] text-slate-400" /> : <FaChevronDown className="text-[10px] text-slate-400" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        {children}
      </div>
    </div>
  );
};


// ==========================================
// 3. MAIN COMPONENT (BUY CARS PAGE)
// ==========================================
const BuyCars = () => {
  const params = useParams();
  
  // --- States ---
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // This will be the debounced value
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = window.localStorage.getItem('cars24-wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [compareList, setCompareList] = useState([]);
  const [sortBy, setSortBy] = useState('relevance');

  // Filters State
  const [filters, setFilters] = useState({
    brands: [],
    bodyTypes: [],
    fuels: [],
    transmissions: [],
    owners: [],
    priceRange: null // {min, max}
  });

  const category = params.category || 'used';
  const pageContent = {
    used: {
      heroTitle: 'Buy Used Cars With Confidence.',
      heroSubtitle: 'Choose from over 5,000+ verified, pre-owned cars with easy EMI, home test drives, and trusted inspection reports.',
      listingHeadline: 'Used Cars in India',
    },
    popular: {
      heroTitle: 'Shop Popular Cars',
      heroSubtitle: 'Explore the most sought-after models from top brands, all carefully selected for value and reliability.',
      listingHeadline: 'Popular Cars',
    },
    premium: {
      heroTitle: 'Premium Used Cars',
      heroSubtitle: 'Find luxury pre-owned cars with excellent condition reports, premium support and flexible financing.',
      listingHeadline: 'Premium Cars',
    },
    budget: {
      heroTitle: 'Budget Friendly Cars',
      heroSubtitle: 'Browse affordable verified used cars that deliver great value without compromising on quality.',
      listingHeadline: 'Budget Cars',
    },
    new: {
      heroTitle: 'New Arrivals',
      heroSubtitle: 'Discover the latest used cars added to our stock from trusted sellers across India.',
      listingHeadline: 'New Arrivals',
    },
  };

  const currentPage = pageContent[category] || pageContent.used;

  // --- Effects ---
  useEffect(() => {
    // Simulate Network Request
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Debounce search term
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setSearchTerm(inputValue);
    }, 300); // 300ms delay

    return () => clearTimeout(debounceTimer);
  }, [inputValue]);

  useEffect(() => {
    try {
      window.localStorage.setItem('cars24-wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore storage failures
    }
  }, [wishlist]);

  // --- Handlers ---
  const toggleFilter = (category, value) => {
    setFilters(prev => {
      const current = prev[category];
      const updated = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const handlePriceFilter = (budget) => {
    setFilters(prev => ({
      ...prev,
      priceRange: prev.priceRange?.label === budget.label ? null : budget
    }));
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const toggleCompare = (car) => {
    setCompareList(prev => {
      if (prev.find(c => c.id === car.id)) return prev.filter(c => c.id !== car.id);
      if (prev.length >= 3) {
        alert("You can compare up to 3 cars max!");
        return prev;
      }
      return [...prev, car];
    });
  };

  const clearAllFilters = () => {
    setFilters({ brands: [], bodyTypes: [], fuels: [], transmissions: [], owners: [], priceRange: null });
    setSearchTerm('');
  };

  // --- Filter Logic ---
  const filteredInventory = useMemo(() => {
    let result = [...INVENTORY];

    const { category, brandName } = params;

    // Category filter from URL
    if (category) {
      switch (category) {
        case 'popular':
          result = result.filter(c => c.popular);
          break;
        case 'premium':
          result = result.filter(c => c.bodyType === 'Luxury');
          break;
        case 'budget':
          result = result.filter(c => c.priceValue < 1000000);
          break;
        case 'new':
          result = result.filter(c => c.year >= 2023);
          break;
        // 'all' case needs no filter
        case 'all':
        default:
          break;
      }
    }
    if (brandName) {
      result = result.filter(c => c.make.toLowerCase() === brandName.toLowerCase());
    }
    // 1. Search
    if (searchTerm) {
      const searchWords = searchTerm.toLowerCase().split(' ').filter(w => w.length > 0);
      result = result.filter(car => {
        const carString = `
          ${car.make} 
          ${car.model} 
          ${car.year} 
          ${car.fuel} 
          ${car.transmission} 
          ${car.bodyType} 
          ${car.features.join(' ')}
        `.toLowerCase();
        return searchWords.every(word => carString.includes(word));
      });
    }

    // 2. Checkbox Filters
    if (filters.brands.length > 0) result = result.filter(c => filters.brands.includes(c.make));
    if (filters.bodyTypes.length > 0) result = result.filter(c => filters.bodyTypes.includes(c.bodyType));
    if (filters.fuels.length > 0) result = result.filter(c => filters.fuels.includes(c.fuel));
    if (filters.transmissions.length > 0) result = result.filter(c => filters.transmissions.includes(c.transmission));
    if (filters.owners.length > 0) result = result.filter(c => filters.owners.includes(c.owner));

    // 3. Price Filter
    if (filters.priceRange) {
      result = result.filter(c => c.priceValue >= filters.priceRange.min && c.priceValue <= filters.priceRange.max);
    }

    // 4. Sorting
    switch (sortBy) {
      case 'price_low': result.sort((a, b) => a.priceValue - b.priceValue); break;
      case 'price_high': result.sort((a, b) => b.priceValue - a.priceValue); break;
      case 'km_low': result.sort((a, b) => a.kms - b.kms); break;
      case 'year_new': result.sort((a, b) => b.year - a.year); break;
      default: break; // relevance
    }

    return result;
  }, [filters, searchTerm, sortBy, params]);


  // ==========================================
  // RENDER UI
  // ==========================================
  return (
    <>
      <style>{`
        :root { --c-blue: #2563EB; --c-orange: #FF6B00; --c-dark: #0F172A; }
        
        .mega-hero {
          background: linear-gradient(135deg, var(--c-dark) 0%, #1e293b 100%);
          position: relative;
          overflow: hidden;
        }
        .mega-hero::before {
          content: ''; position: absolute; top: -20%; right: -10%; width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 60%);
          border-radius: 50%; pointer-events: none;
        }
        
        .fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; transform: translateY(20px); }
        @keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }
        
        .badge-assured { background: linear-gradient(90deg, #FF6B00 0%, #FF8533 100%); }
        .btn-primary { background-color: var(--c-orange); color: white; font-weight: 700; border-radius: 0.75rem; transition: all 0.3s; }
        .btn-primary:hover { background-color: #e66000; transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(255, 107, 0, 0.3); }
        
        .spec-pill { background: #f8fafc; border: 1px solid #f1f5f9; padding: 0.4rem 0.6rem; border-radius: 0.5rem; font-size: 0.75rem; font-weight: 600; color: #475569; display: flex; align-items: center; gap: 0.3rem; }
        
        .car-card-hover { transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); }
        .car-card-hover:hover { transform: translateY(-8px); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1); border-color: #BFDBFE; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        
        .skeleton { background: #e2e8f0; border-radius: 8px; position: relative; overflow: hidden; }
        .skeleton::after {
          content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          animation: skeletonLoad 1.5s infinite;
        }
        @keyframes skeletonLoad { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }

        /* Compare Bar Animation */
        .compare-bar-enter { transform: translateY(100%); transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .compare-bar-active { transform: translateY(0); }
      `}</style>

      <div className="bg-slate-50 min-h-screen pb-24">
        {/* ==========================================
            HERO SECTION (SEARCH & BANNER)
        ========================================== */}
        <div className="w-full px-4 sm:px-6 lg:px-8 mb-8">
          <div className="mega-hero rounded-[2rem] p-8 md:p-12 lg:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10 fade-in-up relative">
            <img
              src="https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80"
              alt="cars background"
              className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-30"
            />
            <div className="flex-1 text-white z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider mb-6">
                <FaStar className="text-orange-400" /> 140-Point Inspection
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                {currentPage.heroTitle.includes('With Confidence') ? (
                  <>
                    {currentPage.heroTitle.replace(' With Confidence.', '')} <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                      With Confidence.
                    </span>
                  </>
                ) : (
                  currentPage.heroTitle
                )}
              </h1>
              <p className="mt-4 text-lg text-slate-300 max-w-xl">
                {currentPage.heroSubtitle}
              </p>
              
              <div className="mt-8 bg-white p-2 rounded-[1.5rem] flex items-center max-w-2xl shadow-xl">
                <FaSearch className="text-slate-400 ml-4 text-lg" />
                <input
                  type="text"
                  placeholder="Search by make, model, year, feature..."
                  className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-slate-800 font-medium"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <button className="btn-primary px-8 py-3.5 hidden sm:block">Search</button>
              </div>
            </div>
            
            <div className="relative z-10 w-full max-w-xl">
              <div className="rounded-[2rem] border border-white/20 bg-white/95 p-6 shadow-2xl backdrop-blur-lg">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Unlock best price</p>
                    <h2 className="mt-3 text-2xl font-bold text-slate-900">Get instant car valuation</h2>
                  </div>
                  <div className="rounded-3xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white">₹40L+ sold</div>
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-700">
                    Enter your full registration number
                    <input
                      type="text"
                      placeholder="DL 03 AB 1234"
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                  <button className="w-full rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition">
                    Get instant car price
                  </button>
                  <p className="text-sm text-slate-500">The same as your registration number. We use verified market data to estimate value instantly.</p>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {['Maruti', 'Hyundai', 'Mahindra'].map((brand) => (
                    <div key={brand} className="rounded-3xl border border-slate-200 bg-slate-50 p-3 text-center text-xs font-semibold text-slate-700">
                      {brand}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* ==========================================
            MAIN CONTENT (SIDEBAR + GRID)
        ========================================== */}
        <div className="w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          
          {/* MOBILE FILTER TOGGLE */}
          <div className="lg:hidden flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Used Cars in India</h2>
            <button onClick={() => setIsMobileFilterOpen(true)} className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-full font-bold text-slate-700 shadow-sm">
              <FaFilter /> Filters
            </button>
          </div>

          {/* LEFT SIDEBAR FILTERS */}
          <aside className={`fixed inset-0 z-50 bg-white lg:static lg:bg-transparent lg:block lg:z-auto transition-transform duration-300 ${isMobileFilterOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
            <div className="h-full flex flex-col lg:sticky lg:top-24 rounded-2xl lg:border lg:border-slate-200 bg-white shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-5 flex items-center justify-between border-b border-slate-100 bg-slate-50 lg:bg-white">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2"><FaFilter className="text-blue-600"/> Filters</h2>
                <div className="flex items-center gap-4">
                  <button onClick={clearAllFilters} className="text-sm font-bold text-blue-600 hover:underline">Clear All</button>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="lg:hidden p-2 bg-slate-200 rounded-full text-slate-600"><FaTimes /></button>
                </div>
              </div>
              
              {/* Filter Content */}
              <div className="p-5 flex-1 overflow-y-auto custom-scrollbar">
                
                {/* Budget */}
                <FilterAccordion title="Budget">
                  <div className="space-y-3">
                    {FILTER_DATA.budgets.map(budget => (
                      <label key={budget.label} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="radio" name="budget" 
                          checked={filters.priceRange?.label === budget.label}
                          onChange={() => handlePriceFilter(budget)}
                          className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500" 
                        />
                        <span className="text-sm font-semibold text-slate-600 group-hover:text-blue-600 transition">{budget.label}</span>
                      </label>
                    ))}
                  </div>
                </FilterAccordion>

                {/* Brand / Make */}
                <FilterAccordion title="Brands & Models">
                  <div className="space-y-3">
                    {FILTER_DATA.brands.map(brand => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          checked={filters.brands.includes(brand)}
                          onChange={() => toggleFilter('brands', brand)}
                          className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" 
                        />
                        <span className="text-sm font-semibold text-slate-600 group-hover:text-blue-600 transition">{brand}</span>
                      </label>
                    ))}
                  </div>
                </FilterAccordion>

                {/* Body Type */}
                <FilterAccordion title="Body Type" isOpenDefault={false}>
                  <div className="grid grid-cols-2 gap-2">
                    {FILTER_DATA.bodyTypes.map(type => (
                      <button 
                        key={type}
                        onClick={() => toggleFilter('bodyTypes', type)}
                        className={`py-2 px-1 text-xs font-bold rounded-lg border transition ${filters.bodyTypes.includes(type) ? 'bg-blue-50 border-blue-600 text-blue-700' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </FilterAccordion>

                {/* Fuel & Transmission */}
                <FilterAccordion title="Fuel & Transmission" isOpenDefault={false}>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Fuel Type</p>
                      <div className="flex flex-wrap gap-2">
                        {FILTER_DATA.fuels.map(f => (
                           <button key={f} onClick={() => toggleFilter('fuels', f)} className={`px-3 py-1.5 text-xs font-bold rounded-full border transition ${filters.fuels.includes(f) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}`}>{f}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Transmission</p>
                      <div className="flex flex-wrap gap-2">
                        {FILTER_DATA.transmissions.map(t => (
                           <button key={t} onClick={() => toggleFilter('transmissions', t)} className={`px-3 py-1.5 text-xs font-bold rounded-full border transition ${filters.transmissions.includes(t) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}`}>{t}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                </FilterAccordion>

              </div>
              {/* Mobile apply button */}
              <div className="p-4 lg:hidden border-t border-slate-200">
                 <button onClick={() => setIsMobileFilterOpen(false)} className="w-full btn-primary py-3">Apply Filters</button>
              </div>
            </div>
          </aside>


          {/* RIGHT SIDE: CAR LISTING */}
          <div className="flex-1 flex flex-col">
            
            {/* Top Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm fade-in-up">
              <div>
              <h2 className="text-xl font-black text-slate-900">{currentPage.listingHeadline}</h2>
                <p className="text-sm font-medium text-slate-500 mt-1">Showing {filteredInventory.length} results based on your filters</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition ${viewMode === 'grid' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-800'}`} title="Grid View"><FaThLarge /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition ${viewMode === 'list' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-800'}`} title="List View"><FaList /></button>
                </div>
                <select 
                  className="bg-slate-50 border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="relevance">Sort By: Relevance</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="km_low">Kms Driven: Lowest</option>
                  <option value="year_new">Model: Newest First</option>
                </select>
              </div>
            </div>

            {/* Tags area */}
            {(filters.brands.length > 0 || filters.priceRange || filters.bodyTypes.length > 0) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.priceRange && (
                  <span className="bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    {filters.priceRange.label} <FaTimes className="cursor-pointer" onClick={() => handlePriceFilter(filters.priceRange)}/>
                  </span>
                )}
                {filters.brands.map(b => (
                  <span key={b} className="bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    {b} <FaTimes className="cursor-pointer" onClick={() => toggleFilter('brands', b)}/>
                  </span>
                ))}
                <button onClick={clearAllFilters} className="text-xs font-bold text-red-500 hover:underline ml-2">Clear All Filters</button>
              </div>
            )}

            {/* Grid Layout */}
            {isLoading ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className={`border border-slate-200 rounded-2xl p-4 bg-white ${viewMode === 'list' ? 'flex gap-6 h-[250px]' : 'h-[380px] flex flex-col'}`}>
                    <div className={`skeleton ${viewMode === 'list' ? 'w-[280px] h-full rounded-xl' : 'w-full h-[200px] rounded-xl mb-4'}`}></div>
                    <div className="flex-1 space-y-4">
                      <div className="skeleton h-6 w-3/4"></div>
                      <div className="skeleton h-4 w-1/2"></div>
                      <div className="skeleton h-10 w-full mt-auto"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredInventory.length > 0 ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {filteredInventory.map((car, idx) => (
                  <CarCard 
                    key={car.id} 
                    car={car} 
                    viewMode={viewMode}
                    onCompare={toggleCompare}
                    isCompared={compareList.some(c => c.id === car.id)}
                    onWishlist={toggleWishlist}
                    isWishlisted={wishlist.includes(car.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-200 p-12 text-center fade-in-up">
                <img src="https://img.freepik.com/free-vector/no-data-concept-illustration_114360-536.jpg" alt="No Data" className="w-64 h-64 object-contain opacity-50 mb-6" />
                <h3 className="text-2xl font-bold text-slate-800">No cars match your filters</h3>
                <p className="text-slate-500 mt-2 max-w-md">Try removing some filters or changing your budget to see more options.</p>
                <button onClick={clearAllFilters} className="mt-6 btn-primary px-8 py-3">View All Cars</button>
              </div>
            )}
            
            {/* Pagination Placeholder */}
            {filteredInventory.length > 0 && (
              <div className="mt-12 flex justify-center items-center gap-2">
                <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-50"><FaChevronLeft /></button>
                <button className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-md">1</button>
                <button className="w-10 h-10 rounded-full border border-slate-300 bg-white font-bold flex items-center justify-center hover:bg-slate-50">2</button>
                <button className="w-10 h-10 rounded-full border border-slate-300 bg-white font-bold flex items-center justify-center hover:bg-slate-50">3</button>
                <span className="text-slate-400">...</span>
                <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-500 hover:bg-slate-100"><FaChevronRight /></button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==========================================
          COMPARE STICKY FOOTER
      ========================================== */}
      <div className={`fixed bottom-0 left-0 right-0 bg-white border-t-4 border-blue-600 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] z-[100] p-4 compare-bar-enter ${compareList.length > 0 ? 'compare-bar-active' : ''}`}>
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 w-full overflow-x-auto custom-scrollbar pb-2 md:pb-0">
            {compareList.map(car => (
              <div key={car.id} className="relative flex items-center gap-3 bg-slate-50 border border-slate-200 p-2 rounded-xl min-w-[200px]">
                <img src={car.images[0]} alt="car" className="w-16 h-12 object-cover rounded-md" />
                <div>
                  <p className="text-xs font-bold text-slate-800 line-clamp-1">{car.make} {car.model}</p>
                  <p className="text-sm font-black text-blue-600">{car.price}</p>
                </div>
                <button onClick={() => toggleCompare(car)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-100 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition"><FaTimes size={10} /></button>
              </div>
            ))}
            {/* Empty Slots */}
            {[...Array(3 - compareList.length)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 bg-slate-50 border border-dashed border-slate-300 p-2 rounded-xl min-w-[200px] h-[66px] opacity-50 justify-center">
                <span className="text-xs font-bold text-slate-400">Add Car {compareList.length + i + 1}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button onClick={() => setCompareList([])} className="text-sm font-bold text-slate-500 hover:text-red-500 transition">Clear All</button>
            <button className={`btn-primary px-8 py-3 flex items-center gap-2 ${compareList.length < 2 ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={compareList.length < 2}>
              Compare Cars <FaExchangeAlt />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuyCars;