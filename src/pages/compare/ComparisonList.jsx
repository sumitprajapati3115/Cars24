import React, { useState, useMemo } from 'react';
import { 
  ListChecks, Star, Sparkles, Search, Filter, Calendar, 
  ArrowRight, Trash2, Share2, MoreVertical, LayoutGrid, 
  List as ListIcon, ChevronDown, ChevronUp, CheckCircle2,
  Clock, Zap, Shield, MapPin, Tag, Activity, TrendingUp,
  CarFront, ArrowUpRight, AlertCircle, Bookmark, BookmarkCheck
} from 'lucide-react';

// ==========================================
// 1. COMPREHENSIVE MOCK DATABASE
// ==========================================
const SAVED_COMPARISONS = [
  {
    id: 'comp-101',
    dateSaved: '2026-07-15T10:30:00Z',
    status: 'Active',
    category: 'Mid-size SUV',
    tags: ['Premium', 'Family'],
    insights: 'Creta offers better resale value, while Seltos provides more tech features.',
    carA: {
      name: 'Hyundai Creta',
      variant: 'SX (O) 1.5 AT',
      image: 'https://images.unsplash.com/photo-1616422285623-14ff0164858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹19.00 Lakh',
      specs: { mileage: '17.4 kmpl', power: '113 bhp', safety: '6 Airbags' },
      pros: ['Panoramic Sunroof', 'Comfortable ride']
    },
    carB: {
      name: 'Kia Seltos',
      variant: 'GTX Plus 1.5 DCT',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹19.40 Lakh',
      specs: { mileage: '16.5 kmpl', power: '158 bhp', safety: 'Level 2 ADAS' },
      pros: ['Sporty Performance', 'Dual Screen Display']
    }
  },
  {
    id: 'comp-102',
    dateSaved: '2026-07-10T14:15:00Z',
    status: 'Saved',
    category: 'Compact SUV',
    tags: ['Budget', 'City'],
    insights: 'Nexon leads in safety (5-Star), Brezza offers superior fuel efficiency.',
    carA: {
      name: 'Tata Nexon',
      variant: 'Creative Plus AMT',
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹12.50 Lakh',
      specs: { mileage: '17.0 kmpl', power: '118 bhp', safety: '5-Star NCAP' },
      pros: ['Build Quality', 'Bold Stance']
    },
    carB: {
      name: 'Maruti Brezza',
      variant: 'ZXI AT',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹12.64 Lakh',
      specs: { mileage: '19.8 kmpl', power: '102 bhp', safety: '4-Star NCAP' },
      pros: ['Reliability', 'High Mileage']
    }
  },
  {
    id: 'comp-103',
    dateSaved: '2026-07-05T09:20:00Z',
    status: 'Archived',
    category: 'Electric Vehicle',
    tags: ['Eco-Friendly', 'Future-proof'],
    insights: 'Nexon EV has a proven track record, XUV400 offers slightly more cabin space.',
    carA: {
      name: 'Tata Nexon EV',
      variant: 'Empowered Plus LR',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹19.29 Lakh',
      specs: { mileage: '465 km/charge', power: '143 bhp', safety: '5-Star NCAP' },
      pros: ['V2L Technology', 'Feature Loaded']
    },
    carB: {
      name: 'Mahindra XUV400',
      variant: 'EL Pro 39.4 kWh',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹17.49 Lakh',
      specs: { mileage: '456 km/charge', power: '148 bhp', safety: '6 Airbags' },
      pros: ['Spacious Cabin', 'Fast Acceleration']
    }
  },
  {
    id: 'comp-104',
    dateSaved: '2026-06-28T16:45:00Z',
    status: 'Active',
    category: 'Sedan',
    tags: ['Executive', 'Comfort'],
    insights: 'Virtus is a driver’s delight, City remains the undisputed king of rear-seat comfort.',
    carA: {
      name: 'Honda City',
      variant: 'ZX CVT',
      image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹16.05 Lakh',
      specs: { mileage: '18.4 kmpl', power: '119 bhp', safety: 'ADAS Level 2' },
      pros: ['Silky Smooth Engine', 'Rear Seat Space']
    },
    carB: {
      name: 'VW Virtus',
      variant: 'Topline 1.0 AT',
      image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹16.20 Lakh',
      specs: { mileage: '18.1 kmpl', power: '114 bhp', safety: '5-Star Global NCAP' },
      pros: ['German Build Quality', 'Massive Boot']
    }
  },
  {
    id: 'comp-105',
    dateSaved: '2026-06-20T11:10:00Z',
    status: 'Saved',
    category: 'Off-Road SUV',
    tags: ['Lifestyle', '4x4'],
    insights: 'Thar has immense road presence and power, Jimny is lightweight and extremely practical for tight trails.',
    carA: {
      name: 'Mahindra Thar',
      variant: 'LX 4-Str Hard Top AT',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹16.94 Lakh',
      specs: { mileage: '15.2 kmpl', power: '150 bhp', safety: '4-Star Global NCAP' },
      pros: ['Powerful Engines', 'Street Cred']
    },
    carB: {
      name: 'Maruti Jimny',
      variant: 'Alpha AT',
      image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹14.95 Lakh',
      specs: { mileage: '16.3 kmpl', power: '103 bhp', safety: '6 Airbags Standard' },
      pros: ['5-Door Practicality', 'Lightweight 4x4']
    }
  }
];

const CATEGORIES = ['All', 'Mid-size SUV', 'Compact SUV', 'Off-Road SUV', 'Sedan', 'Electric Vehicle'];

// ==========================================
// 2. MAIN COMPONENT
// ==========================================
const ComparisonList = () => {
  // State Management
  const [comparisons, setComparisons] = useState(SAVED_COMPARISONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [expandedId, setExpandedId] = useState(null); // For inline accordion
  const [sortBy, setSortBy] = useState('newest');

  // Derived State / Filtering Logic
  const filteredComparisons = useMemo(() => {
    let result = comparisons.filter(comp => {
      const matchesSearch = 
        comp.carA.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        comp.carB.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeCategory === 'All' || comp.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.dateSaved) - new Date(a.dateSaved);
      if (sortBy === 'oldest') return new Date(a.dateSaved) - new Date(b.dateSaved);
      return 0;
    });

    return result;
  }, [comparisons, searchQuery, activeCategory, sortBy]);

  // Handlers
  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const removeComparison = (id, e) => {
    e.stopPropagation(); // Prevent triggering the accordion
    if(window.confirm('Are you sure you want to remove this saved comparison?')) {
      setComparisons(comparisons.filter(c => c.id !== id));
    }
  };

  // Helper function to format date
  const formatDate = (isoString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(isoString).toLocaleDateString('en-IN', options);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">

      <main className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8 py-10">
        
        {/* --- HERO DASHBOARD SECTION --- */}
        <section className="mb-10 rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Background Icons */}
          <div className="absolute top-10 right-10 opacity-5">
            <BookmarkCheck size={250} />
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold tracking-wider text-xs uppercase mb-6 border border-cyan-500/30">
                <Bookmark size={14} /> Personal Workspace
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
                Your Saved <span className="text-cyan-400">Comparisons</span>
              </h2>
              <p className="text-slate-300 text-lg">
                Pick up exactly where you left off. Review your shortlisted vehicles side-by-side, check updated prices, and finalize your next big purchase.
              </p>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 flex flex-col items-center justify-center min-w-[140px]">
                <div className="text-4xl font-black text-cyan-400 mb-1">{comparisons.length}</div>
                <div className="text-slate-300 font-medium uppercase tracking-wider text-xs">Saved Drafts</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 flex flex-col items-center justify-center min-w-[140px]">
                <div className="text-4xl font-black text-emerald-400 mb-1">2</div>
                <div className="text-slate-300 font-medium uppercase tracking-wider text-xs">Price Drops</div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid xl:grid-cols-[1fr_350px] gap-8">
          
          {/* --- MAIN CONTENT AREA --- */}
          <div className="space-y-6">
            
            {/* Toolbar: Search, Filters, Toggles */}
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center sticky top-4 z-20">
              
              {/* Search */}
              <div className="relative w-full md:w-80">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search cars by name..."
                  className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-shadow outline-none font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* View Toggles & Sort */}
              <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
                    title="List View"
                  >
                    <ListIcon size={20} />
                  </button>
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
                    title="Grid View"
                  >
                    <LayoutGrid size={20} />
                  </button>
                </div>
                
                <div className="relative group">
                  <button className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100 transition-colors">
                    <Calendar size={18} className="text-slate-400" />
                    Sort: {sortBy === 'newest' ? 'Newest' : 'Oldest'}
                    <ChevronDown size={16} />
                  </button>
                  {/* Simple Dropdown simulation on hover */}
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30 overflow-hidden">
                    <button onClick={() => setSortBy('newest')} className="w-full text-left px-4 py-3 text-sm font-medium hover:bg-slate-50 text-slate-700">Newest First</button>
                    <button onClick={() => setSortBy('oldest')} className="w-full text-left px-4 py-3 text-sm font-medium hover:bg-slate-50 text-slate-700 border-t border-slate-100">Oldest First</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-slate-900 text-white shadow-md' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-cyan-300 hover:bg-cyan-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Comparison List/Grid */}
            {filteredComparisons.length > 0 ? (
              <div className={viewMode === 'grid' ? "grid md:grid-cols-2 gap-6" : "flex flex-col gap-5"}>
                {filteredComparisons.map((item) => (
                  <article 
                    key={item.id} 
                    className={`bg-white border transition-all duration-300 overflow-hidden cursor-pointer group ${
                      expandedId === item.id 
                        ? 'border-cyan-300 shadow-xl rounded-[2rem]' 
                        : 'border-slate-200 shadow-sm hover:shadow-md hover:border-cyan-200 rounded-3xl'
                    }`}
                    onClick={() => toggleExpand(item.id)}
                  >
                    {/* Card Header (Always visible) */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
                            item.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                            item.status === 'Saved' ? 'bg-amber-100 text-amber-700' : 
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {item.status}
                          </span>
                          <span className="flex items-center gap-1 text-slate-500 text-sm font-medium">
                            <Clock size={14} /> Saved {formatDate(item.dateSaved)}
                          </span>
                        </div>
                        
                        {/* Action Menu */}
                        <div className="flex items-center gap-1">
                          <button 
                            className="p-2 text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-full transition-colors"
                            onClick={(e) => { e.stopPropagation(); /* share logic */ }}
                            title="Share Comparison"
                          >
                            <Share2 size={18} />
                          </button>
                          <button 
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                            onClick={(e) => removeComparison(item.id, e)}
                            title="Delete Comparison"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>

                      {/* Versus Layout */}
                      <div className="relative flex items-center justify-between gap-4">
                        
                        {/* Car A */}
                        <div className="flex-1 text-center group/cara">
                          <div className="relative h-24 sm:h-32 rounded-2xl bg-slate-100 mb-3 overflow-hidden border border-slate-200">
                            <img src={item.carA.image} alt={item.carA.name} className="w-full h-full object-cover group-hover/cara:scale-110 transition-transform duration-500" />
                          </div>
                          <h3 className="font-black text-slate-900 text-lg md:text-xl truncate" title={item.carA.name}>{item.carA.name}</h3>
                          <p className="text-cyan-600 font-bold mt-1">{item.carA.price}</p>
                        </div>

                        {/* VS Badge */}
                        <div className="shrink-0 relative z-10 mx-[-10px]">
                          <div className="w-12 h-12 rounded-full bg-slate-900 border-4 border-white text-white flex items-center justify-center font-black text-sm shadow-md">
                            VS
                          </div>
                        </div>

                        {/* Car B */}
                        <div className="flex-1 text-center group/carb">
                          <div className="relative h-24 sm:h-32 rounded-2xl bg-slate-100 mb-3 overflow-hidden border border-slate-200">
                            <img src={item.carB.image} alt={item.carB.name} className="w-full h-full object-cover group-hover/carb:scale-110 transition-transform duration-500" />
                          </div>
                          <h3 className="font-black text-slate-900 text-lg md:text-xl truncate" title={item.carB.name}>{item.carB.name}</h3>
                          <p className="text-cyan-600 font-bold mt-1">{item.carB.price}</p>
                        </div>
                      </div>

                      {/* Quick Insight & Expand Arrow */}
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-slate-600 text-sm max-w-[80%]">
                          <Sparkles size={16} className="text-amber-500 shrink-0" />
                          <span className="truncate">{item.insights}</span>
                        </div>
                        <div className={`p-1.5 rounded-full bg-slate-50 text-slate-400 transition-transform ${expandedId === item.id ? 'rotate-180 bg-cyan-50 text-cyan-600' : 'group-hover:bg-slate-200'}`}>
                          <ChevronDown size={20} />
                        </div>
                      </div>
                    </div>

                    {/* Expandable Content Area */}
                    {expandedId === item.id && (
                      <div className="bg-slate-50 border-t border-slate-200 p-6 animate-in slide-in-from-top-2 fade-in duration-200">
                        
                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                          {/* Car A Detailed Specs */}
                          <div className="space-y-4">
                            <h4 className="text-sm font-bold uppercase text-slate-400 tracking-wider">Specs: {item.carA.name}</h4>
                            <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-3 shadow-sm">
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Tag size={14}/> Variant</span>
                                <span className="font-bold text-slate-900">{item.carA.variant}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Zap size={14}/> Power</span>
                                <span className="font-bold text-slate-900">{item.carA.specs.power}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Activity size={14}/> Mileage</span>
                                <span className="font-bold text-slate-900">{item.carA.specs.mileage}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Shield size={14}/> Safety</span>
                                <span className="font-bold text-slate-900">{item.carA.specs.safety}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {item.carA.pros.map((pro, i) => (
                                <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                                  <CheckCircle2 size={12} /> {pro}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Car B Detailed Specs */}
                          <div className="space-y-4">
                            <h4 className="text-sm font-bold uppercase text-slate-400 tracking-wider">Specs: {item.carB.name}</h4>
                            <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-3 shadow-sm">
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Tag size={14}/> Variant</span>
                                <span className="font-bold text-slate-900">{item.carB.variant}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Zap size={14}/> Power</span>
                                <span className="font-bold text-slate-900">{item.carB.specs.power}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Activity size={14}/> Mileage</span>
                                <span className="font-bold text-slate-900">{item.carB.specs.mileage}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex items-center gap-2"><Shield size={14}/> Safety</span>
                                <span className="font-bold text-slate-900">{item.carB.specs.safety}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {item.carB.pros.map((pro, i) => (
                                <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                                  <CheckCircle2 size={12} /> {pro}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Full Comparison Button */}
                        <div className="flex justify-center">
                          <button 
                            className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-slate-900/20 transition-all flex items-center gap-2"
                            onClick={(e) => { e.stopPropagation(); /* Navigate to deep comparison page */ }}
                          >
                            Continue Full Comparison <ArrowUpRight size={18} />
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              // Empty State
              <div className="bg-white rounded-[2rem] border border-slate-200 p-12 text-center shadow-sm">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CarFront size={48} className="text-slate-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No comparisons found</h3>
                <p className="text-slate-500 max-w-md mx-auto mb-8">
                  We couldn't find any saved comparisons matching your current filters. Try clearing your search or browsing all categories.
                </p>
                <button 
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 px-8 rounded-full transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* --- SIDEBAR: ANALYTICS & INSIGHTS --- */}
          <div className="space-y-6">
            
            {/* Quick Stats Widget */}
            <div className="bg-white rounded-[2rem] border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                <TrendingUp size={20} className="text-cyan-500" /> Your Preferences
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-50 flex items-center justify-center shrink-0">
                    <CarFront className="text-cyan-600" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Top Category</p>
                    <p className="text-sm font-black text-slate-900">SUVs (60%)</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Tag className="text-emerald-600" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Avg Budget</p>
                    <p className="text-sm font-black text-slate-900">₹15.5 Lakhs</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
                    <Zap className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Preferred Fuel</p>
                    <p className="text-sm font-black text-slate-900">Petrol / EV Hybrid</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Recommendations Widget */}
            <div className="bg-slate-900 rounded-[2rem] p-6 shadow-xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={100} />
              </div>
              <div className="relative z-10">
                <span className="bg-cyan-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Suggested for you
                </span>
                <h3 className="text-xl font-bold mt-4 mb-2">Based on your SUV searches</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  Users who compared the Creta and Seltos also looked at the new Honda Elevate. Want to start a new comparison?
                </p>
                
                <div className="bg-white/10 rounded-2xl p-4 border border-white/20 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
                         <img src="https://images.unsplash.com/photo-1616422285623-14ff0164858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Creta" className="rounded-full object-cover w-full h-full" />
                      </div>
                      <span className="text-xs font-medium">Creta</span>
                    </div>
                    <div className="text-cyan-400 font-black text-sm">VS</div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
                         {/* Placeholder for Elevate image */}
                         <CarFront size={24} className="text-slate-400" />
                      </div>
                      <span className="text-xs font-medium">Elevate</span>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                  Compare Now <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Help Alert */}
            <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 flex items-start gap-4">
              <AlertCircle className="text-blue-500 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-sm font-bold text-blue-900 mb-1">Price Updates</h4>
                <p className="text-xs text-blue-700 leading-relaxed">
                  Prices shown are ex-showroom. Actual on-road prices may vary based on your state and local taxes.
                </p>
              </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
};

export default ComparisonList;