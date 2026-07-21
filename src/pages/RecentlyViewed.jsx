import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { INVENTORY } from '../../src/components/common/inventory.js';
import { FaRoad, FaGasPump } from 'react-icons/fa';

const RecentlyViewed = () => {
  const [viewedCars, setViewedCars] = useState([]);

  useEffect(() => {
    const viewedIds = JSON.parse(localStorage.getItem('recentlyViewedCars') || '[]');
    if (viewedIds.length > 0) {
      const cars = viewedIds.map(id => INVENTORY.find(car => car.id === id)).filter(Boolean);
      setViewedCars(cars);
    }
  }, []);

  if (viewedCars.length === 0) {
    return null; // Don't render the section if there's nothing to show
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Recently Viewed</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {viewedCars.map(car => (
          <Link to={`/cars/${car.id}`} key={car.id} className="group block rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-800 group-hover:text-blue-600">{car.year} {car.make} {car.model}</h3>
              <p className="text-lg font-black text-slate-900 mt-2">{car.price}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                <span><FaRoad className="inline mr-1" />{car.kms.toLocaleString()} km</span>
                <span><FaGasPump className="inline mr-1" />{car.fuel}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;