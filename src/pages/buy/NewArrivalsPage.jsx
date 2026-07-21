import React from 'react';
import NewArrivals from '../../components/common/NewArrivals';

const NewArrivalsPage = () => {
  return (
    <div className="bg-gradient-to-b from-white via-pink-50 to-pink-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <NewArrivals />
        </div>
      </div>
    </div>
  );
};

export default NewArrivalsPage;
