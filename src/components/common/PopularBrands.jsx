import CarCard from '../../components/common/CarCard';
import { cars } from '../../data/cars';
 

const PopularBrands = () => {
  const popularCars = cars.filter(car => car.tags.includes('popular'));

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popularCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularBrands;