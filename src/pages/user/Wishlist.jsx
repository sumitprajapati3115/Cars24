import React, { useEffect, useState } from 'react';
import { 
  HeartCrack, Search, MapPin, Gauge, Fuel, 
  Settings, User, CheckCircle2, Trash2, 
  PhoneCall, ShieldCheck, ArrowRight, Star
} from 'lucide-react';

// Demo data for preview purposes if local storage is empty
const DEMO_CARS = [
  {
    id: 'car-1',
    make: 'Hyundai',
    model: 'Creta',
    year: 2022,
    price: '₹ 14,50,000',
    bodyType: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    kms: 24500,
    owner: '1st Owner',
    location: 'Mumbai, MH',
    images: ['https://images.unsplash.com/photo-1629897048514-3dd74142fffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    certified: true
  },
  {
    id: 'car-2',
    make: 'Honda',
    model: 'City',
    year: 2021,
    price: '₹ 11,20,000',
    bodyType: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Manual',
    kms: 38000,
    owner: '2nd Owner',
    location: 'Delhi, NCR',
    images: ['https://images.unsplash.com/photo-1590362891991-f776e747a588?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    certified: false
  }
];

const Wishlist = () => {
  const [wishlistedCars, setWishlistedCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for a smooth UI entrance
    setTimeout(() => {
      try {
        const stored = window.localStorage.getItem('cars24-wishlist');
        if (stored) {
          const parsedData = JSON.parse(stored);
          // If empty, load demo data just to show off this beautiful UI!
          setWishlistedCars(parsedData.length > 0 ? parsedData : DEMO_CARS); 
        } else {
          setWishlistedCars(DEMO_CARS);
        }
      } catch {
        setWishlistedCars([]);
      }
      setIsLoading(false);
    }, 600);
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlistedCars.filter((car) => car.id !== id);
    setWishlistedCars(updated);
    try {
      window.localStorage.setItem('cars24-wishlist', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 font-sans">
      
      {/* ==========================================
          HERO HEADER WITH BACKGROUND IMAGE
      ========================================== */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden mb-12 shadow-2xl rounded-b-[3rem] lg:rounded-b-[4rem]">
        {/* Background Image */}
        <div 
          className="absolute inset-0 w-full h-full z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}
        ></div>
        
        {/* Gradients & Overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        <div className="absolute inset-0 z-10 bg-cyan-900/20 mix-blend-multiply"></div>
        
        {/* Header Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-cyan-300 font-bold tracking-widest text-xs uppercase mb-6">
            <Star size={14} className="text-amber-400" fill="currentColor" />
            Your Personal Garage
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight drop-shadow-lg">
            My <span className="text-cyan-400">Wishlist</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-medium drop-shadow-md">
            Your curated collection of dream cars. Review your favorites, compare specs, and take the next step towards your perfect ride.
          </p>
        </div>
      </div>

      {/* ==========================================
          MAIN CONTENT AREA
      ========================================== */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header Stats Strip */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            Saved Vehicles
            <span className="bg-cyan-100 text-cyan-800 py-1 px-3 rounded-full text-sm font-black">
              {wishlistedCars.length}
            </span>
          </h2>
        </div>

        {/* Loading Skeleton or Content */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-cyan-200 border-t-cyan-600 rounded-full animate-spin"></div>
          </div>
        ) : wishlistedCars.length === 0 ? (
          
          /* EMPTY STATE */
          <div className="rounded-[3rem] border border-slate-200 bg-white p-16 text-center shadow-sm flex flex-col items-center">
            <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-6">
              <HeartCrack size={40} className="text-rose-400" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4">Your garage is empty</h2>
            <p className="text-slate-500 text-lg max-w-md mb-8">
              Looks like you haven't found your perfect match yet. Explore our huge collection of premium certified cars.
            </p>
            <a 
              href="/buy-cars/all" 
              className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-8 rounded-full transition-all shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-1"
            >
              <Search size={20} />
              Explore Cars Now
            </a>
          </div>

        ) : (
          
          /* CARS GRID */
          <div className="grid gap-8 lg:grid-cols-2">
            {wishlistedCars.map((car) => (
              <article 
                key={car.id} 
                className="group flex flex-col sm:flex-row rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm hover:shadow-2xl hover:border-cyan-200 transition-all duration-300 overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative h-64 w-full sm:w-2/5 rounded-[1.5rem] overflow-hidden shrink-0">
                  <img
                    src={car.images?.[0] || 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80'}
                    alt={`${car.make} ${car.model}`}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Floating Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {car.certified && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-white shadow-sm">
                        <ShieldCheck size={14} /> Certified
                      </span>
                    )}
                  </div>
                  {/* Wishlist Active Icon */}
                  <button 
                    onClick={() => removeFromWishlist(car.id)}
                    className="absolute top-3 right-3 p-2.5 rounded-full bg-white/80 backdrop-blur-md text-rose-500 hover:bg-rose-500 hover:text-white transition-colors shadow-sm"
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Details Section */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6 sm:pl-8">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">{car.year}</p>
                        <h3 className="text-2xl font-black text-slate-900 leading-tight">
                          {car.make} <span className="text-slate-600 font-bold">{car.model}</span>
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-2xl font-black text-cyan-600 mb-5">{car.price}</p>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <Gauge size={16} className="text-slate-400" /> {car.kms.toLocaleString()} km
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <Fuel size={16} className="text-slate-400" /> {car.fuel}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <Settings size={16} className="text-slate-400" /> {car.transmission}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <User size={16} className="text-slate-400" /> {car.owner}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col xl:flex-row items-center gap-3 pt-4 border-t border-slate-100 mt-auto">
                    <button className="w-full xl:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 shadow-md">
                      <PhoneCall size={16} />
                      Test Drive
                    </button>
                    <a
                      href={`/buy-cars/${car.id}`}
                      className="w-full xl:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-cyan-600 hover:text-cyan-700"
                    >
                      View Details <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;