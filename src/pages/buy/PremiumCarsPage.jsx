import React from 'react';
import PremiumCars from '../../components/common/PremiumCars';

const PremiumCarsPage = () => {
  return (
    <div className="bg-gradient-to-b from-white via-purple-50 to-purple-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <PremiumCars />
        </div>
      </div>
    </div>
  );
};

export default PremiumCarsPage;
