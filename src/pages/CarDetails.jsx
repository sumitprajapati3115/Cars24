import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { INVENTORY } from '../../src/components/common/inventory.js';

const CarDetails = () => {
  const { carId } = useParams();
  const car = INVENTORY.find(c => c.id === carId);

  useEffect(() => {
    if (car) {
      const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewedCars') || '[]');
      // Add to front, remove duplicates, and keep only the last 5
      const updatedViewed = [car.id, ...recentlyViewed.filter(id => id !== car.id)].slice(0, 5);
      localStorage.setItem('recentlyViewedCars', JSON.stringify(updatedViewed));
    }
  }, [car, carId]);

  if (!car) {
    return (
      <div className="bg-slate-50">
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] bg-white p-8 shadow">
          <h2 className="text-2xl font-bold text-slate-900">{car.make} {car.model}</h2>
          <p className="mt-3 text-slate-600">Detailed specs, photos, and seller info will appear here.</p>
        </section>
      </main>
    </div>
  );
};

export default CarDetails;
