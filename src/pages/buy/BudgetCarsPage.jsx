import React from 'react';
import BudgetCars from '../../components/common/BudgetCars';

const BudgetCarsPage = () => {
  return (
    <div className="bg-gradient-to-b from-white via-emerald-50 to-emerald-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <BudgetCars />
        </div>
      </div>
    </div>
  );
};

export default BudgetCarsPage;
