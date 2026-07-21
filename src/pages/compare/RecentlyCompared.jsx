import React, { useState, useMemo, useEffect } from 'react';
import { 
  Clock, Heart, Star, Search, Filter, Calendar, 
  ArrowRight, Trash2, Share2, MoreVertical, LayoutGrid, 
  List as ListIcon, ChevronDown, ChevronRight, Activity,
  TrendingUp, CarFront, Zap, Shield, MapPin, Tag, 
  History, Bookmark, ExternalLink, AlertCircle, PlayCircle,
  ThumbsUp, BarChart3, RotateCcw, CheckCircle2, Pin
} from 'lucide-react';

// ==========================================
// 1. COMPREHENSIVE MOCK DATABASE
// ==========================================
const HISTORY_DB = [
  {
    id: 'hist-001',
    timestamp: '2026-07-20T07:15:00Z', // Today
    category: 'Sedan',
    views: 3,
    status: 'completed',
    verdict: 'Honda City wins on rear-seat comfort, Ciaz on fuel economy.',
    carA: {
      name: 'Honda City',
      brand: 'Honda',
      image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹11.82 - 16.30 Lakh'
    },
    carB: {
      name: 'Maruti Ciaz',
      brand: 'Maruti Suzuki',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹9.40 - 12.29 Lakh'
    }
  },
  {
    id: 'hist-002',
    timestamp: '2026-07-19T14:30:00Z', // Yesterday
    category: 'Premium Hatchback',
    views: 1,
    status: 'draft',
    verdict: 'Pending full review of safety features.',
    carA: {
      name: 'Toyota Glanza',
      brand: 'Toyota',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹6.86 - 10.00 Lakh'
    },
    carB: {
      name: 'Hyundai i20',
      brand: 'Hyundai',
      image: 'https://images.unsplash.com/photo-1616422285623-14ff0164858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹7.04 - 11.21 Lakh'
    }
  },
  {
    id: 'hist-003',
    timestamp: '2026-07-15T09:45:00Z', // This Week
    category: 'Mid-size SUV',
    views: 5,
    status: 'completed',
    verdict: 'XUV700 dominates with tech & power; Safari offers superior 3rd-row space.',
    carA: {
      name: 'Mahindra XUV700',
      brand: 'Mahindra',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹13.99 - 26.99 Lakh'
    },
    carB: {
      name: 'Tata Safari',
      brand: 'Tata',
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹16.19 - 27.34 Lakh'
    }
  },
  {
    id: 'hist-004',
    timestamp: '2026-07-10T16:20:00Z', // This Month
    category: 'Compact SUV',
    views: 2,
    status: 'completed',
    verdict: 'Sonet offers premium interiors; Venue provides a more balanced ride.',
    carA: {
      name: 'Kia Sonet',
      brand: 'Kia',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹7.99 - 15.69 Lakh'
    },
    carB: {
      name: 'Hyundai Venue',
      brand: 'Hyundai',
      image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹7.94 - 13.48 Lakh'
    }
  },
  {
    id: 'hist-005',
    timestamp: '2026-06-25T11:10:00Z', // Older
    category: 'Compact SUV',
    views: 1,
    status: 'archived',
    verdict: 'Kicks is discontinued in some areas; Duster awaits next-gen update.',
    carA: {
      name: 'Nissan Kicks',
      brand: 'Nissan',
      image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹9.50 - 14.90 Lakh'
    },
    carB: {
      name: 'Renault Duster',
      brand: 'Renault',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹8.59 - 14.25 Lakh'
    }
  },
  {
    id: 'hist-006',
    timestamp: '2026-06-15T18:00:00Z', // Older
    category: 'Electric Vehicle',
    views: 8,
    status: 'completed',
    verdict: 'Nexon EV remains the practical choice; XUV400 brings raw acceleration.',
    carA: {
      name: 'Tata Nexon EV',
      brand: 'Tata',
      image: 'https://images.unsplash.com/photo-1616422285623-14ff0164858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹14.49 - 19.49 Lakh'
    },
    carB: {
      name: 'Mahindra XUV400',
      brand: 'Mahindra',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      price: '₹15.49 - 17.49 Lakh'
    }
  }
];

// User analytics mock data
const USER_STATS = {
  totalComparisons: 24,
  topCategory: 'SUVs',
  mostSearchedBrand: 'Hyundai',
  avgTimeSpent: '12 mins'
};

// ==========================================
// 2. UTILITY FUNCTIONS
// ==========================================
const getTimeAgo = (dateString) => {
  const date = new Date(dateString);
  const now = new Date('2026-07-20T08:02:52Z'); // Fixed to provided context time for consistency
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 172800) return 'Yesterday';
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
  
  return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
};

// ==========================================
// 3. MAIN COMPONENT
// ==========================================
const RecentlyCompared = () => {
  // State
  const [history, setHistory] = useState(HISTORY_DB);
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('all'); // all, today, week, month
  const [viewMode, setViewMode] = useState('grid'); // 'list' or 'grid'
  const [pinnedItems, setPinnedItems] = useState(['hist-003']); // Array of pinned IDs
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Derived State
  const filteredHistory = useMemo(() => {
    let result = [...history];

    // Search Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.carA.name.toLowerCase().includes(q) || 
        item.carB.name.toLowerCase().includes(q) ||
        item.carA.brand.toLowerCase().includes(q) || 
        item.carB.brand.toLowerCase().includes(q)
      );
    }

    // Time Filter
    const now = new Date('2026-07-20T08:02:52Z');
    if (timeFilter !== 'all') {
      result = result.filter(item => {
        const itemDate = new Date(item.timestamp);
        const diffDays = (now - itemDate) / (1000 * 60 * 60 * 24);
        
        if (timeFilter === 'today') return diffDays < 1;
        if (timeFilter === 'week') return diffDays <= 7;
        if (timeFilter === 'month') return diffDays <= 30;
        return true;
      });
    }

    // Sort: Pinned first, then by date descending
    result.sort((a, b) => {
      const aPinned = pinnedItems.includes(a.id);
      const bPinned = pinnedItems.includes(b.id);
      
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
      
      return new Date(b.timestamp) - new Date(a.timestamp);
    });

    return result;
  }, [history, searchQuery, timeFilter, pinnedItems]);

  // Handlers
  const togglePin = (id, e) => {
    e.stopPropagation();
    setPinnedItems(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const deleteHistoryItem = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Remove this comparison from your history?')) {
      setHistory(prev => prev.filter(item => item.id !== id));
      setPinnedItems(prev => prev.filter(p => p !== id));
    }
  };

  const clearAllHistory = () => {
    if (window.confirm('Are you sure you want to clear your entire comparison history? This cannot be undone.')) {
      setHistory([]);
      setPinnedItems([]);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">

      <main className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8 py-10">
        
        {/* --- HERO DASHBOARD --- */}
        <section className="mb-10 rounded-[2.5rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 lg:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <History size={250} />
          </div>
          
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold tracking-wider text-xs uppercase mb-4 border border-cyan-500/30">
              <Activity size={14} /> Session Tracker
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-3">
              Recently <span className="text-cyan-400">Compared</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-xl">
              Access your previous sessions, review expert verdicts, and finalize your car buying journey without losing progress.
            </p>
          </div>
          
          <div className="relative z-10 flex flex-wrap gap-4 justify-center">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex flex-col items-center justify-center min-w-[120px]">
              <div className="text-3xl font-black text-white mb-1">{history.length}</div>
              <div className="text-slate-400 font-semibold uppercase tracking-wider text-xs">Total Views</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex flex-col items-center justify-center min-w-[120px]">
              <div className="text-3xl font-black text-cyan-400 mb-1">{pinnedItems.length}</div>
              <div className="text-slate-400 font-semibold uppercase tracking-wider text-xs">Pinned</div>
            </div>
          </div>
        </section>

        <div className="grid xl:grid-cols-[1fr_320px] gap-8">
          
          {/* --- MAIN CONTENT AREA --- */}
          <div className="space-y-6">
            
            {/* Toolbar */}
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center sticky top-4 z-30">
              
              {/* Search */}
              <div className="relative w-full md:w-72">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search history..."
                  className="block w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-shadow outline-none font-medium text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Filters & View Toggles */}
              <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end overflow-x-auto pb-1 md:pb-0">
                
                {/* Time Filter Dropdown (Simulated as inline buttons for better UX) */}
                <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200 shrink-0">
                  {['all', 'today', 'week', 'month'].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeFilter(tf)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${
                        timeFilter === tf 
                          ? 'bg-white text-slate-900 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>

                <div className="w-px h-8 bg-slate-200 hidden md:block"></div>

                <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200 shrink-0">
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <ListIcon size={18} />
                  </button>
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <LayoutGrid size={18} />
                  </button>
                </div>
                
                <button 
                  onClick={handleRefresh}
                  className={`p-2.5 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-cyan-600 hover:border-cyan-200 transition-all ${isRefreshing ? 'animate-spin text-cyan-600 border-cyan-600' : ''}`}
                  title="Refresh History"
                >
                  <RotateCcw size={18} />
                </button>
              </div>
            </div>

            {/* Render List or Grid */}
            {filteredHistory.length > 0 ? (
              <div className={viewMode === 'grid' ? "grid md:grid-cols-2 gap-6" : "flex flex-col gap-4"}>
                {filteredHistory.map((item) => {
                  const isPinned = pinnedItems.includes(item.id);
                  
                  return (
                    <article 
                      key={item.id} 
                      className={`group relative bg-white border transition-all duration-300 overflow-hidden cursor-pointer ${
                        viewMode === 'grid' ? 'rounded-[2rem] flex flex-col' : 'rounded-3xl flex flex-col sm:flex-row'
                      } ${
                        isPinned ? 'border-amber-300 shadow-md' : 'border-slate-200 shadow-sm hover:shadow-lg hover:border-cyan-300'
                      }`}
                    >
                      {/* Pinned Indicator Strip */}
                      {isPinned && (
                        <div className={`absolute top-0 left-0 bg-amber-400 z-10 ${viewMode === 'grid' ? 'h-1.5 w-full' : 'w-1.5 h-full'}`}></div>
                      )}

                      {/* Header / Top Section */}
                      <div className={`p-6 ${viewMode === 'list' ? 'sm:w-1/3 sm:border-r border-slate-100 flex flex-col justify-center bg-slate-50/50' : 'border-b border-slate-100'}`}>
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-slate-400" />
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                              {getTimeAgo(item.timestamp)}
                            </span>
                          </div>
                          
                          {/* Quick Actions */}
                          <div className={`flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity ${viewMode === 'list' ? 'hidden sm:flex' : ''}`}>
                            <button 
                              onClick={(e) => togglePin(item.id, e)}
                              className={`p-1.5 rounded-full transition-colors ${isPinned ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'}`}
                              title={isPinned ? "Unpin" : "Pin to top"}
                            >
                              <Pin size={16} fill={isPinned ? "currentColor" : "none"} />
                            </button>
                            <button 
                              onClick={(e) => deleteHistoryItem(item.id, e)}
                              className="p-1.5 rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                              title="Delete from history"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-center gap-3">
                          <div className="text-center flex-1">
                            <h4 className="font-black text-slate-900 text-lg leading-tight mb-1">{item.carA.name}</h4>
                            <span className="text-xs font-bold text-cyan-600">{item.carA.price.split(' ')[0]}</span>
                          </div>
                          <div className="shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-black">
                            VS
                          </div>
                          <div className="text-center flex-1">
                            <h4 className="font-black text-slate-900 text-lg leading-tight mb-1">{item.carB.name}</h4>
                            <span className="text-xs font-bold text-cyan-600">{item.carB.price.split(' ')[0]}</span>
                          </div>
                        </div>
                      </div>

                      {/* Content / Images Section */}
                      <div className={`p-6 flex-1 flex flex-col justify-between ${viewMode === 'list' ? 'sm:w-2/3' : ''}`}>
                        
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <div className="flex-1 h-20 rounded-xl bg-slate-100 overflow-hidden relative border border-slate-200">
                            <img src={item.carA.image} alt={item.carA.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          </div>
                          <div className="flex-1 h-20 rounded-xl bg-slate-100 overflow-hidden relative border border-slate-200">
                            <img src={item.carB.image} alt={item.carB.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          </div>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-bold mb-3">
                            <Tag size={12} /> {item.category}
                          </div>
                          
                          <div className="bg-cyan-50/50 rounded-xl p-3 border border-cyan-100/50">
                            <div className="flex items-start gap-2">
                              <CheckCircle2 size={16} className="text-cyan-500 mt-0.5 shrink-0" />
                              <p className="text-sm text-slate-700 line-clamp-2">{item.verdict}</p>
                            </div>
                          </div>
                        </div>

                        {/* Resume Button */}
                        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                          <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-colors shadow-md group-hover:shadow-lg">
                            <PlayCircle size={16} /> Resume Session
                          </button>
                        </div>

                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              // Empty State
              <div className="bg-white rounded-[2rem] border border-slate-200 p-16 text-center shadow-sm flex flex-col items-center">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <Search size={40} className="text-slate-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No history found</h3>
                <p className="text-slate-500 max-w-md mb-8">
                  {searchQuery 
                    ? `No recent comparisons match "${searchQuery}". Try adjusting your search or filters.` 
                    : "You haven't compared any cars recently. Start a new comparison to see your history here."}
                </p>
                <button 
                  onClick={() => { setSearchQuery(''); setTimeFilter('all'); }}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-full transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
            
            {/* Load More (Visual only) */}
            {filteredHistory.length > 0 && filteredHistory.length < history.length && (
              <div className="flex justify-center mt-8">
                <button className="text-slate-500 font-bold text-sm px-6 py-3 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors">
                  Load Older History
                </button>
              </div>
            )}
          </div>

          {/* --- SIDEBAR: INSIGHTS & UTILITIES --- */}
          <div className="space-y-6">
            
            {/* User Stats Card */}
            <div className="bg-white rounded-[2rem] border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                <BarChart3 size={20} className="text-cyan-500" /> Your Trends
              </h3>
              
              <div className="space-y-5">
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><History size={12}/> Total Sessions</p>
                  <p className="text-xl font-black text-slate-900">{USER_STATS.totalComparisons} <span className="text-sm font-medium text-emerald-500 ml-1">+12% this week</span></p>
                </div>
                
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><CarFront size={12}/> Most Searched</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-700 text-xs">
                      HYU
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{USER_STATS.mostSearchedBrand}</p>
                      <p className="text-xs text-slate-500">{USER_STATS.topCategory}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro Tip Card */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[2rem] p-6 shadow-xl text-white">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4 border border-white/20">
                <Star className="text-amber-400" size={24} fill="currentColor" />
              </div>
              <h3 className="text-lg font-bold mb-2">Save for Later</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Found the perfect match? Click the "Pin" icon on any history card to keep it at the top of your list permanently.
              </p>
              <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2.5 px-4 rounded-xl transition-colors text-sm">
                Got it
              </button>
            </div>

            {/* Clear History Utility */}
            <div className="bg-white rounded-[2rem] border border-rose-100 p-6 shadow-sm text-center">
              <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <AlertCircle size={24} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Privacy & Data</h4>
              <p className="text-xs text-slate-500 mb-4">Want a fresh start? You can clear all your recent comparison data.</p>
              <button 
                onClick={clearAllHistory}
                disabled={history.length === 0}
                className="text-rose-600 font-bold text-sm px-4 py-2 rounded-full border border-rose-200 hover:bg-rose-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full"
              >
                Clear All History
              </button>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
};

export default RecentlyCompared;