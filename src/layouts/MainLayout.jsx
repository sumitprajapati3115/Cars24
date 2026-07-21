import { Link, useLocation, Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import PageHeader from '../components/common/PageHeader';

const getPageMeta = (pathname) => {
  const normalizedPath = pathname.split('?')[0].split('#')[0].toLowerCase();
  const buyImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80';
  const allCarsImage = 'https://images.unsplash.com/photo-1517632298123-8170a14fe77a?auto=format&fit=crop&w=1600&q=80';
  const popularImage = 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=1600&q=80';
  const budgetImage = 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80';
  const premiumImage = 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80';
  const newImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80';
  const sellImage = 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80';
  const offerImage = 'https://images.unsplash.com/photo-1549925242-14b89a3622a5?auto=format&fit=crop&w=1600&q=80';
  const inspectImage = 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=80';
  const financeImage = 'https://img.republicworld.com/all_images/car-loan-1747907934563-16_9.webp?w=1280&h=720&q=75&format=webp';
  const loanImage = 'https://img.republicworld.com/all_images/car-loan-1747907934563-16_9.webp?w=1280&h=720&q=75&format=webp';
  const emiCalculatorImage = 'https://static.vecteezy.com/system/resources/thumbnails/007/183/855/small_2x/credit-card-car-model-and-notebook-on-wooden-desk-shopping-online-and-car-payment-by-using-laptop-free-photo.jpg';
  const loanAgainstCarImage = 'https://d31xsmoz1lk3y3.cloudfront.net/big/1016769.jpg?v=1535405812';
  const creditImage = 'https://images.unsplash.com/photo-1535904338664-1ee1f8b3a312?auto=format&fit=crop&w=1600&q=80';
  const creditScoreImage = 'https://tse1.mm.bing.net/th/id/OIP.RauVsci1xe2FMiwv_QgfywHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';
  const loanOffersImage = 'https://media.mahindrafinance.com/2026/01/What-are-the-Tax-Benefits-of-a-Car-Loan.jpeg';
  const insuranceImage = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80';
  const renewImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80';
  const claimsImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80';
  const dealersImage = 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=80';
  const compareImage = 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80';
  const aboutImage = 'https://m.atcdn.co.uk/retailer/media/w1266/8a42962c945f1548019465f5ea2601c8.jpg';
  const contactImage = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80';
  const servicesImage = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80';
  const valuationImage = 'https://images.unsplash.com/photo-1524223881056-1c3f0a9c79a7?auto=format&fit=crop&w=1600&q=80';
  const detailsImage = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80';
  const wishlistImage = 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80';
  const notificationsImage = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80';
  const defaultImage = 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80';

  if (normalizedPath === '/' || normalizedPath === '') {
    return {
      title: 'Premium Cars, Effortless Buying',
      subtitle: 'Explore handpicked cars, smart finance options, and seamless selling experiences in one refined place.',
      badge: 'New experience',
      imageUrl: aboutImage,
    };
  }

  if (normalizedPath === '/buy-cars/used' || normalizedPath === '/buy-cars') {
    return {
      title: 'Buy Used Cars',
      subtitle: 'Choose from over 5,000+ verified pre-owned cars with easy EMI, home test drives, and trusted inspection reports.',
      badge: 'Verified inventory',
      imageUrl: buyImage,
    };
  }

  if (normalizedPath === '/buy-cars/all') {
    return {
      title: 'All Cars',
      subtitle: 'Browse every car in our inventory, from budget-friendly options to premium choices.',
      badge: 'Full inventory',
      imageUrl: 'https://cdn.dlron.us/static/dealer-16311/ford_dealer_banner.jpg',
    };
  }

  if (normalizedPath === '/buy-cars/popular') {
    return {
      title: 'Popular Brands',
      subtitle: 'Discover the most sought-after cars from top brands, curated for reliability and value.',
      badge: 'Top picks',
      imageUrl: 'https://s1.cdn.autoevolution.com/images/news/holy-trinity-of-hypercars-for-sale-at-villa-erba-117894_1.jpg',
    };
  }

  if (normalizedPath === '/buy-cars/budget') {
    return {
      title: 'Budget Friendly Cars',
      subtitle: 'Find the best budget-certified cars that offer value without compromise.',
      badge: 'Smart buys',
      imageUrl: 'https://acko-cms.ackoassets.com/how_much_to_spend_on_a_car_in_India_4654e7ea90.png',
    };
  }

  if (normalizedPath === '/buy-cars/premium') {
    return {
      title: 'Premium Used Cars',
      subtitle: 'Explore luxury pre-owned cars in excellent condition with trusted inspection reports.',
      badge: 'Luxury selection',
      imageUrl: 'https://autonexa.com/wp-content/uploads/2020/12/luxury-cars.jpg',
    };
  }

  if (normalizedPath === '/buy-cars/new') {
    return {
      title: 'New Arrivals',
      subtitle: 'See the latest cars added to our listings, updated daily for fresh options.',
      badge: 'Just arrived',
      imageUrl: 'https://www.xtremecarrental.co.za/wp-content/uploads/2021/10/10-Best-Cars-to-Rent-for-A-Road-Trip-with-MyChoize-768x512.jpg',
    };
  }

  if (normalizedPath === '/car-valuation' || normalizedPath.startsWith('/sell')) {
    return {
      title: 'Sell Your Car with Confidence',
      subtitle: 'Get an instant valuation, inspection support, and a fast path to your best offer.',
      badge: 'Trusted selling',
      imageUrl: sellImage,
    };
  }

  if (normalizedPath.startsWith('/get-offer')) {
    return {
      title: 'Get Your Best Offer',
      subtitle: 'Share your car details and receive a trusted market price quickly.',
      badge: 'Fast offer',
      imageUrl: offerImage,
    };
  }

  if (normalizedPath === '/car-details') {
    return {
      title: 'Car Details',
      subtitle: 'View the full specifications, features, and pricing information before you buy.',
      badge: 'Vehicle info',
      imageUrl: detailsImage,
    };
  }

  if (normalizedPath.startsWith('/inspection')) {
    return {
      title: 'Book an Inspection',
      subtitle: 'Schedule a quick, reliable car inspection at your preferred location.',
      badge: 'Trusted checks',
      imageUrl: inspectImage,
    };
  }

  if (normalizedPath === '/finance') {
    return {
      title: 'Flexible Car Finance',
      subtitle: 'Compare loans, calculate EMI, and find finance plans tailored to your budget.',
      badge: 'Smart finance',
      imageUrl: financeImage,
    };
  }

  if (normalizedPath === '/finance/car-loan') {
    return {
      title: 'Car Loan',
      subtitle: 'Get attractive rates and flexible repayment options for your next purchase.',
      badge: 'Loan options',
      imageUrl: loanImage,
    };
  }

  if (normalizedPath === '/finance/emi-calculator') {
    return {
      title: 'EMI Calculator',
      subtitle: 'Estimate your monthly payments quickly and plan your budget with confidence.',
      badge: 'Easy planning',
      imageUrl: emiCalculatorImage,
    };
  }

  if (normalizedPath === '/finance/loan-against-car') {
    return {
      title: 'Loan Against Car',
      subtitle: 'Use your car as collateral to unlock fast credit with flexible terms.',
      badge: 'Secure financing',
      imageUrl: loanAgainstCarImage,
    };
  }

  if (normalizedPath === '/finance/credit-score') {
    return {
      title: 'Credit Score',
      subtitle: 'Check your score and learn how to improve your chances for better loan offers.',
      badge: 'Score insight',
      imageUrl: creditScoreImage,
    };
  }

  if (normalizedPath === '/finance/loan-offers') {
    return {
      title: 'Loan Offers',
      subtitle: 'Browse tailored loan offers from trusted partners and choose what fits your need.',
      badge: 'Best rates',
      imageUrl: loanOffersImage,
    };
  }

  if (normalizedPath === '/insurance') {
    return {
      title: 'Protect Your Ride',
      subtitle: 'Discover reliable insurance plans with fast claims and great coverage.',
      badge: 'Peace of mind',
      imageUrl: insuranceImage,
    };
  }

  if (normalizedPath === '/insurance/car-insurance') {
    return {
      title: 'Car Insurance',
      subtitle: 'Choose plans that protect your car, passengers, and finances.',
      badge: 'Smart cover',
      imageUrl: insuranceImage,
    };
  }

  if (normalizedPath === '/insurance/renew') {
    return {
      title: 'Renew Insurance',
      subtitle: 'Keep your coverage active with seamless renewal and transparent pricing.',
      badge: 'Renew today',
      imageUrl: renewImage,
    };
  }

  if (normalizedPath === '/insurance/claim-support') {
    return {
      title: 'Claim Support',
      subtitle: 'Get expert help for fast, hassle-free insurance claims when you need it most.',
      badge: 'Claim help',
      imageUrl: claimsImage,
    };
  }

  if (normalizedPath === '/insurance/offers') {
    return {
      title: 'Insurance Offers',
      subtitle: 'Compare savings, add-ons, and premium plans from top insurers.',
      badge: 'Hot deals',
      imageUrl: insuranceImage,
    };
  }

  if (normalizedPath === '/dealers') {
    return {
      title: 'Dealers',
      subtitle: 'Find verified dealers near you and get the best support for your next purchase.',
      badge: 'Dealer network',
      imageUrl: dealersImage,
    };
  }

  if (normalizedPath === '/dealers/find') {
    return {
      title: 'Find Dealers',
      subtitle: 'Locate verified dealers near you and connect instantly for the best deals.',
      badge: 'Verified network',
      imageUrl: dealersImage,
    };
  }

  if (normalizedPath === '/dealers/trusted') {
    return {
      title: 'Trusted Dealers',
      subtitle: 'Work with licensed dealers who offer quality service and transparent pricing.',
      badge: 'Trusted network',
      imageUrl: dealersImage,
    };
  }

  if (normalizedPath === '/compare-cars') {
    return {
      title: 'Compare Cars',
      subtitle: 'Compare features, pricing, and performance side by side before you decide.',
      badge: 'Better choice',
      imageUrl: compareImage,
    };
  }

  if (normalizedPath === '/compare-cars/comparison-list') {
    return {
      title: 'Comparison List',
      subtitle: 'Review your selected cars and make the smartest purchase decision.',
      badge: 'Side-by-side',
      imageUrl: compareImage,
    };
  }

  if (normalizedPath === '/compare-cars/recently-compared') {
    return {
      title: 'Recently Compared',
      subtitle: 'Revisit cars you compared recently and continue your search with confidence.',
      badge: 'Recent picks',
      imageUrl: compareImage,
    };
  }

  if (normalizedPath === '/about') {
    return {
      title: 'About Shree Mahadev Motors',
      subtitle: 'We make buying, selling, and financing cars simpler with a premium experience.',
      badge: 'Why we exist',
      imageUrl: aboutImage,
    };
  }

  if (normalizedPath === '/services') {
    return {
      title: 'Our Services',
      subtitle: 'Book, track, and manage your car service appointments with ease.',
      badge: 'Service made simple',
      imageUrl: servicesImage,
    };
  }

  if (normalizedPath === '/services/booking') {
    return {
      title: 'Book a Service',
      subtitle: 'Schedule your next car service with trusted technicians and transparent pricing.',
      badge: 'Easy booking',
      imageUrl: servicesImage,
    };
  }

  if (normalizedPath === '/services/track') {
    return {
      title: 'Track Service',
      subtitle: 'See your service status in real time and stay informed every step of the way.',
      badge: 'Live updates',
      imageUrl: servicesImage,
    };
  }

  if (normalizedPath === '/contact') {
    return {
      title: 'Contact Us',
      subtitle: 'Need help or have a question? Our team is ready to support your journey.',
      badge: 'We are here',
      imageUrl: contactImage,
    };
  }

  if (normalizedPath === '/wishlist') {
    return {
      title: 'Wishlist',
      subtitle: 'Save your favorite cars and access them anytime from your account.',
      badge: 'Saved cars',
      imageUrl: wishlistImage,
    };
  }

  if (normalizedPath === '/notifications') {
    return {
      title: 'Notifications',
      subtitle: 'Stay up to date with alerts, offers, and account updates.',
      badge: 'Latest updates',
      imageUrl: notificationsImage,
    };
  }

  if (normalizedPath === '/login') {
    return {
      title: 'Welcome Back',
      subtitle: 'Sign in to Shree Mahadev Motors to access your wishlist, bookings, and account preferences.',
      badge: 'Member access',
      imageUrl: aboutImage,
    };
  }

  if (normalizedPath === '/register') {
    return {
      title: 'Create Your Account',
      subtitle: 'Join Shree Mahadev Motors to manage your deals, saves, and dream car journey.',
      badge: 'Start today',
      imageUrl: aboutImage,
    };
  }

  return {
    title: 'Shree Mahadev Motors Experience',
    subtitle: 'Premium automotive solutions built for modern buyers and sellers.',
    badge: 'Explore more',
    imageUrl: defaultImage,
  };
};

const MainLayout = () => {
  const location = useLocation();
  const pageMeta = getPageMeta(location.pathname);
  const isHomePage = location.pathname === '/';
  const isPopularBrandsPage = location.pathname === '/buy-cars/popular';

  return (
    <div className={`min-h-screen text-slate-900 ${!isHomePage && !isPopularBrandsPage ? 'bg-slate-50' : ''}`}>
      <Navbar />
      <main className={isHomePage || isPopularBrandsPage ? 'pt-20 sm:pt-24' : 'pt-0'}>
        {!isHomePage && !isPopularBrandsPage && (
          <PageHeader
            title={pageMeta.title}
            subtitle={pageMeta.subtitle}
            badge={pageMeta.badge}
            imageUrl={pageMeta.imageUrl}
          />
        )}

        <div className={isHomePage || isPopularBrandsPage ? 'w-full' : 'mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
