import React, { useState } from 'react';
import { Star, TrendingUp, Users, Zap, Shield, Heart } from 'lucide-react';

const PopularBrandsPage = () => {
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const brands = [
    {
      id: 1,
      name: 'BMW',
      logo: 'https://cdn.worldvectorlogo.com/logos/bmw.svg',
      color: 'from-blue-600 to-blue-400',
      accent: 'bg-blue-100',
      description: 'Premium German engineering',
      models: ['BMW X5', 'BMW 3 Series', 'BMW 5 Series', 'BMW X3'],
      rating: 4.8,
      reviews: 2450,
      price: '₹28L - ₹85L',
      features: ['Luxury', 'Performance', 'Technology'],
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 2,
      name: 'Mercedes',
      logo: 'https://cdn.worldvectorlogo.com/logos/mercedes-benz-9.svg',
      color: 'from-gray-700 to-gray-500',
      accent: 'bg-gray-100',
      description: 'Elegance meets performance',
      models: ['C-Class', 'E-Class', 'GLC', 'A-Class'],
      rating: 4.9,
      reviews: 3120,
      price: '₹30L - ₹90L',
      features: ['Luxury', 'Safety', 'Comfort'],
      image: 'https://images.unsplash.com/photo-1617093442157-a7259b57402d?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 3,
      name: 'Hyundai',
      logo: 'https://cdn.worldvectorlogo.com/logos/hyundai-motor-company-2.svg',
      color: 'from-red-600 to-red-400',
      accent: 'bg-red-100',
      description: 'Innovation for everyone',
      models: ['Creta', 'i20', 'Venue', 'Tucson'],
      rating: 4.6,
      reviews: 5840,
      price: '₹6L - ₹18L',
      features: ['Value', 'Reliability', 'Features'],
      image: 'https://images.unsplash.com/photo-1616422285920-21b3fba4680d?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 4,
      name: 'Audi',
      logo: 'https://cdn.worldvectorlogo.com/logos/audi-10.svg',
      color: 'from-red-700 to-red-500',
      accent: 'bg-red-100',
      description: 'Vorsprung durch Technik',
      models: ['Q5', 'A6', 'A4', 'Q7'],
      rating: 4.7,
      reviews: 1920,
      price: '₹32L - ₹80L',
      features: ['Technology', 'Design', 'Performance'],
      image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 5,
      name: 'Toyota',
      logo: 'https://cdn.worldvectorlogo.com/logos/toyota-1.svg',
      color: 'from-red-600 to-pink-400',
      accent: 'bg-pink-100',
      description: 'Reliability redefined',
      models: ['Fortuner', 'Innova', 'Glanza', 'Urban Cruiser'],
      rating: 4.8,
      reviews: 6200,
      price: '₹7L - ₹32L',
      features: ['Reliability', 'Mileage', 'Resale Value'],
      image: 'https://images.unsplash.com/photo-1609708536965-6e2ac1f0c6bc?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 6,
      name: 'Honda',
      logo: 'https://cdn.worldvectorlogo.com/logos/honda-9.svg',
      color: 'from-red-700 to-orange-500',
      accent: 'bg-orange-100',
      description: 'The Power of Dreams',
      models: ['City', 'Accord', 'CR-V', 'Jazz'],
      rating: 4.7,
      reviews: 4560,
      price: '₹8L - ₹28L',
      features: ['Fuel Efficiency', 'Safety', 'Comfort'],
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c3ebdc871?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 7,
      name: 'Mahindra',
      logo: 'https://cdn.worldvectorlogo.com/logos/mahindra-rise.svg',
      color: 'from-blue-700 to-cyan-500',
      accent: 'bg-cyan-100',
      description: 'India\'s SUV King',
      models: ['XUV700', 'Scorpio', 'Bolero', 'Thar'],
      rating: 4.5,
      reviews: 3890,
      price: '₹5L - ₹20L',
      features: ['Value', 'Performance', 'Ruggedness'],
      image: 'https://images.unsplash.com/photo-1606611013016-969c19d24e23?auto=format&fit=crop&w=800&h=600&q=80',
    },
    {
      id: 8,
      name: 'Tata',
      logo: 'https://cdn.worldvectorlogo.com/logos/tata-motors-2.svg',
      color: 'from-red-600 to-orange-400',
      accent: 'bg-orange-100',
      description: 'Leading Indian Auto Brand',
      models: ['Nexon', 'Harrier', 'Safari', 'Punch'],
      rating: 4.6,
      reviews: 4320,
      price: '₹5L - ₹18L',
      features: ['Design', 'Tech', 'Value'],
      image: 'https://images.unsplash.com/photo-1626495900129-79518b20d363?auto=format&fit=crop&w=800&h=600&q=80',
    },
  ];

  const toggleFavorite = (id) => {
    setFavorites(favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id]);
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900">
      <div className="w-full h-full px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-5xl sm:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 mb-4">
            Popular Brands
          </h1>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto px-4">
            Discover the most trusted and sought-after car brands with verified inventory, premium features, and exceptional value
          </p>
          <div className="flex gap-2 justify-center mt-4 flex-wrap px-4">
            <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400/50 rounded-full text-cyan-300 text-sm font-semibold">⭐ Top Rated</span>
            <span className="px-4 py-2 bg-purple-500/20 border border-purple-400/50 rounded-full text-purple-300 text-sm font-semibold">📊 8+ Brands</span>
            <span className="px-4 py-2 bg-pink-500/20 border border-pink-400/50 rounded-full text-pink-300 text-sm font-semibold">🚗 32+ Models</span>
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16 w-full">
          {brands.map((brand) => (
            <div
              key={brand.id}
              onClick={() => setSelectedBrand(selectedBrand?.id === brand.id ? null : brand)}
              className="group relative cursor-pointer h-full"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className={`relative h-full bg-gradient-to-br ${brand.color} rounded-2xl p-5 text-white shadow-lg transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-2xl flex flex-col`}>
                {/* Brand Logo */}
                <div className="flex justify-between items-start mb-3">
                  <div className={`h-14 w-14 ${brand.accent} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <img src={brand.logo} alt={brand.name} className="h-9 w-9 object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(brand.id);
                    }}
                    className={`p-2 rounded-full transition flex-shrink-0 ${favorites.includes(brand.id) ? 'bg-red-500/80' : 'bg-white/20 hover:bg-white/40'}`}
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(brand.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Brand Name */}
                <h3 className="text-xl font-black mb-1">{brand.name}</h3>
                <p className="text-xs opacity-90 mb-3">{brand.description}</p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-300 text-yellow-300" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold">{brand.rating}</span>
                  <span className="text-xs opacity-75">({brand.reviews})</span>
                </div>

                {/* Price Range */}
                <div className="mb-3 p-2 bg-white/20 rounded-lg">
                  <p className="text-xs opacity-75 mb-0.5">Price</p>
                  <p className="text-xs font-bold">{brand.price}</p>
                </div>

                {/* Key Features */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {brand.features.map((feature, idx) => (
                    <span key={idx} className="text-xs px-2 py-0.5 bg-white/20 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Expanded Details */}
                {selectedBrand?.id === brand.id && (
                  <div className="mt-3 pt-3 border-t border-white/30 space-y-2">
                    <div>
                      <p className="text-xs font-semibold opacity-75 mb-1">Models:</p>
                      <div className="flex flex-wrap gap-1">
                        {brand.models.map((model, idx) => (
                          <span key={idx} className="text-xs px-1.5 py-0.5 bg-white/10 rounded">
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Hover CTA */}
                <div className="mt-auto pt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-full py-2 text-xs bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16 w-full">
          {[
            { icon: TrendingUp, label: 'Listings', value: '5,000+' },
            { icon: Users, label: 'Customers', value: '50,000+' },
            { icon: Shield, label: 'Models', value: '32+' },
            { icon: Zap, label: 'Finance', value: '5 mins' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4 text-center text-white hover:bg-white/20 transition">
                <Icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <p className="text-xs opacity-75 mb-1">{stat.label}</p>
                <p className="text-lg font-bold text-cyan-300">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-3">Find Your Perfect Car</h2>
          <p className="text-base opacity-90 mb-6 px-4">Premium vehicles with verified inventory and transparent pricing</p>
          <div className="flex gap-3 justify-center flex-wrap px-4">
            <button className="px-6 py-2 bg-white text-cyan-600 font-bold rounded-full hover:bg-slate-100 transition transform hover:scale-105 text-sm sm:text-base">
              Browse All
            </button>
            <button className="px-6 py-2 border-2 border-white text-white font-bold rounded-full hover:bg-white/20 transition text-sm sm:text-base">
              Finance Offer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularBrandsPage;
