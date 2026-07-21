import React from 'react';
import AllCars from '../../components/common/AllCars';

const AllCarsPage = () => {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-slate-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-100">
          <AllCars />
        </div>
      </div>
    </div>
  );
};

export default AllCarsPage;
