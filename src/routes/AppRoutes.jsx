import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import Home from '../pages/Home';
import BuyCars from '../pages/BuyCars';
import SellCar from '../pages/SellCar';
import GetOffer from '../pages/GetOffer';
import Finance from '../pages/Finance';
import CarLoan from '../pages/finance/CarLoan';
import EMICalculator from '../pages/finance/EMICalculator';
import LoanAgainstCar from '../pages/finance/LoanAgainstCar';
import CreditScore from '../pages/finance/CreditScore';
import LoanOffers from '../pages/finance/LoanOffers';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import CarValuation from '../pages/CarValuation';
import CarDetails from '../pages/CarDetails';
import Services from '../pages/Services';
import ServiceBookingPage from '../pages/services/ServiceBookingPage';
import TrackServicePage from '../pages/services/TrackServicePage';
import Insurance from '../pages/Insurance';
import AllCarsPage from '../pages/buy/AllCarsPage';
import PopularBrandsPage from '../pages/buy/PopularBrandsPage';
import BudgetCarsPage from '../pages/buy/BudgetCarsPage';
import PremiumCarsPage from '../pages/buy/PremiumCarsPage';
import NewArrivalsPage from '../pages/buy/NewArrivalsPage';
import CompareCars from '../pages/CompareCars';
import ComparisonList from '../pages/compare/ComparisonList';
import RecentlyCompared from '../pages/compare/RecentlyCompared';
import CarInsurance from '../pages/insurance/CarInsurance';
import RenewInsurance from '../pages/insurance/RenewInsurance';
import ClaimSupport from '../pages/insurance/ClaimSupport';
import InsuranceOffers from '../pages/insurance/InsuranceOffers';
import FindDealers from '../pages/dealers/FindDealers';
import TrustedDealers from '../pages/dealers/TrustedDealers';
import Inspection from '../pages/Inspection';
import Wishlist from '../pages/user/Wishlist';
import Notifications from '../pages/user/Notifications';
import Dashboard from '../pages/admin/Dashboard';
import Cars from '../pages/admin/Cars';
import CMS from '../pages/admin/CMS';
import Dealers from '../pages/admin/Dealers';
import AdminFinance from '../pages/admin/Finance';
import Inspections from '../pages/admin/Inspections';
import Reports from '../pages/admin/Reports';
import Settings from '../pages/admin/Settings';
import Users from '../pages/admin/Users';
import NotFound from '../pages/NotFound';

const AdminRoute = ({ children }) => {
  const role = localStorage.getItem('cars24-role');

  if (role === 'admin') {
    return children;
  }

  return <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="buy-cars" element={<Navigate to="/buy-cars/used" replace />} />
        <Route path="buy-cars/used" element={<BuyCars />} />
        <Route path="buy-cars/:category" element={<BuyCars />} />
        <Route path="buy-cars/all" element={<AllCarsPage />} />
        <Route path="buy-cars/popular" element={<PopularBrandsPage />} />
        <Route path="buy-cars/budget" element={<BudgetCarsPage />} />
        <Route path="buy-cars/premium" element={<PremiumCarsPage />} />
        <Route path="buy-cars/new" element={<NewArrivalsPage />} />
        <Route path="sell-car" element={<SellCar />} />
        <Route path="get-offer" element={<GetOffer />} />
        <Route path="finance" element={<Finance />} />
        <Route path="finance/car-loan" element={<CarLoan />} />
        <Route path="finance/emi-calculator" element={<EMICalculator />} />
        <Route path="finance/loan-against-car" element={<LoanAgainstCar />} />
        <Route path="finance/credit-score" element={<CreditScore />} />
        <Route path="finance/loan-offers" element={<LoanOffers />} />
        <Route path="insurance" element={<Insurance />} />
        <Route path="insurance/car-insurance" element={<CarInsurance />} />
        <Route path="insurance/renew" element={<RenewInsurance />} />
        <Route path="insurance/claim-support" element={<ClaimSupport />} />
        <Route path="insurance/offers" element={<InsuranceOffers />} />
        <Route path="dealers" element={<FindDealers />} />
        <Route path="dealers/find" element={<FindDealers />} />
        <Route path="dealers/trusted" element={<TrustedDealers />} />
        <Route path="compare-cars" element={<CompareCars />} />
        <Route path="compare-cars/comparison-list" element={<ComparisonList />} />
        <Route path="compare-cars/recently-compared" element={<RecentlyCompared />} />
        <Route path="inspection" element={<Inspection />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="notifications" element={<Notifications />} />
        {/* Temporarily disabled while fixing parse errors */}
        <Route path="car-valuation" element={<CarValuation />} />
        <Route path="car-details" element={<CarDetails />} />
        <Route path="services" element={<Services />} />
        <Route path="services/booking" element={<ServiceBookingPage />} />
        <Route path="services/track" element={<TrackServicePage />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="admin" element={<Navigate to="/admin/dashboard" replace />} />
      <Route
        path="admin/dashboard"
        element={
          <AdminRoute>
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/cars"
        element={
          <AdminRoute>
            <AdminLayout>
              <Cars />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/dealers"
        element={
          <AdminRoute>
            <AdminLayout>
              <Dealers />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/finance"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminFinance />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/inspections"
        element={
          <AdminRoute>
            <AdminLayout>
              <Inspections />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/reports"
        element={
          <AdminRoute>
            <AdminLayout>
              <Reports />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/users"
        element={
          <AdminRoute>
            <AdminLayout>
              <Users />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/settings"
        element={
          <AdminRoute>
            <AdminLayout>
              <Settings />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="admin/cms"
        element={
          <AdminRoute>
            <AdminLayout>
              <CMS />
            </AdminLayout>
          </AdminRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
