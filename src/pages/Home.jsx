import { useState, useEffect } from 'react';
import { Star, ChevronDown, ArrowLeft, ArrowRight, ShieldCheck, Banknote, Truck, BadgePercent } from 'lucide-react';
import RecentlyViewed from './RecentlyViewed';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedBudget, setSelectedBudget] = useState('Budget');
  const [heroImageError, setHeroImageError] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [featuredSlide, setFeaturedSlide] = useState(0);
  const budgetOptions = ['Budget', 'Premium', 'Electric', 'SUV'];

  const brandAccentStyles = [
    'from-cyan-100 to-sky-100',
    'from-rose-100 to-orange-100',
    'from-lime-100 to-emerald-100',
    'from-violet-100 to-fuchsia-100',
    'from-amber-100 to-yellow-100',
    'from-slate-100 to-slate-200',
    'from-teal-100 to-cyan-100',
    'from-pink-100 to-rose-100',
  ];

  useEffect(() => {
    const t = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setHeroImageError(false);
  }, [currentSlide]);

  const featuredCars = [
    {
      id: 1,
      name: 'BMW X5',
      price: '₹34.5L',
      type: 'Luxury SUV',
      badge: 'Top Rated',
      accent: 'from-cyan-500 to-blue-500',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 2,
      name: 'Hyundai Creta',
      price: '₹12.8L',
      type: 'Compact SUV',
      badge: 'Best Value',
      accent: 'from-orange-400 to-amber-400',
      image: 'https://images.unsplash.com/photo-1616422285920-21b3fba4680d?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 3,
      name: 'Mercedes C-Class',
      price: '₹28.9L',
      type: 'Executive Sedan',
      badge: 'New Arrival',
      accent: 'from-violet-500 to-fuchsia-500',
      image: 'https://images.unsplash.com/photo-1617093442157-a7259b57402d?auto=format&fit=crop&w=900&q=80',
    },
  ];

  const brands = [
    { name: 'BMW', logo: 'https://cdn.worldvectorlogo.com/logos/bmw.svg' },
    { name: 'Mercedes', logo: 'https://cdn.worldvectorlogo.com/logos/mercedes-benz-9.svg' },
    { name: 'Audi', logo: 'https://cdn.worldvectorlogo.com/logos/audi-10.svg' },
    { name: 'Tata', logo: 'https://cdn.worldvectorlogo.com/logos/tata-motors-2.svg' },
    { name: 'Hyundai', logo: 'https://cdn.worldvectorlogo.com/logos/hyundai-motor-company-2.svg' },
    { name: 'Toyota', logo: 'https://cdn.worldvectorlogo.com/logos/toyota-1.svg' },
    { name: 'Honda', logo: 'https://cdn.worldvectorlogo.com/logos/honda-9.svg' },
    { name: 'Mahindra', logo: 'https://cdn.worldvectorlogo.com/logos/mahindra-rise.svg' },
  ];

  const reasons = [
    { text: 'Certified Vehicles', icon: ShieldCheck },
    { text: 'Instant Finance Approval', icon: Banknote },
    { text: 'Doorstep Delivery', icon: Truck },
    { text: 'Transparent Pricing', icon: BadgePercent },
  ];

  const reviews = [
    {
      name: 'Aarav Sharma',
      location: 'Mumbai, MH',
      quote: 'The entire process was incredibly smooth. From the test drive to the final paperwork, the team was professional and supportive. I got a great deal on my car!',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      rating: 5,
    },
    {
      name: 'Neha Patel',
      location: 'Ahmedabad, GJ',
      quote: 'I was impressed with the transparency and fair pricing. The EMI approval was super quick, and I drove my new car home the same day. Highly recommended!',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      rating: 5,
    },
    {
      name: 'Vikram Singh',
      location: 'Delhi, DL',
      quote: 'Found the perfect SUV for my family. The car was in excellent condition, just as described online. Great customer service from start to finish.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      rating: 4,
    },
  ];

  const faqs = [
    {
      q: 'How does AUTOX help me sell my car?',
      a: 'We provide instant valuation, free inspection at your doorstep, and secure payment transfer, making the process quick and hassle-free.',
      image: 'https://images.unsplash.com/photo-1565109992211-16865a313a89?auto=format&fit=crop&w=800&q=80',
    },
    {
      q: 'Can I finance my car purchase?',
      a: 'Yes, we offer fast and flexible EMI options with competitive interest rates through our trusted banking partners. You can check your eligibility online in minutes.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    },
    {
      q: 'Are all the cars certified?',
      a: 'Absolutely! Every car on our platform goes through a rigorous 150-point inspection to ensure it meets our high standards of quality, safety, and performance.',
      image: 'https://images.unsplash.com/photo-1571007172992-f03bd51b1219?auto=format&fit=crop&w=800&q=80',
    },
    {
      q: 'What is the process for test driving a car?',
      a: 'You can easily schedule a test drive for any car you like, either at our hub or at your home. Just select a time slot that is convenient for you.',
      image: 'https://images.unsplash.com/photo-1541443131436-053c6315d582?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const slides = [
    {
      title: 'Find your next dream car',
      subtitle: 'Premium used cars, fast finance, and doorstep delivery.',
      accent: 'from-cyan-500 to-blue-600',
      image: 'https://www.carzspa.com/wp-content/uploads/2025/08/carzspa-blog-8.webp',
    },
    {
      title: 'Sell in minutes, not days',
      subtitle: 'Get instant valuation and a free inspection in one go.',
      accent: 'from-orange-500 to-rose-500',
      image: 'https://i0.wp.com/www.geekysoumya.com/wp-content/uploads/2021/05/Best-Cars-to-buy-in-India.jpg?w=1920&ssl=1',
    },
    {
      title: 'Drive home with finance ready',
      subtitle: 'Flexible EMI options tailored to your budget.',
      accent: 'from-emerald-500 to-cyan-600',
      image: 'https://stimg.cardekho.com/images/cms/carnewsimages/editorimages/64466c7b3e755.jpg',
    },
  ];

  return (
    <div className="overflow-hidden bg-slate-50">
      <section className="relative isolate min-h-[56vh] sm:min-h-[64vh] lg:min-h-[78vh] overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-800">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {!heroImageError && (
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-95 transition-opacity duration-700"
              onError={() => setHeroImageError(true)}
            />
          )}
          {heroImageError && (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-800" />
          )}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.25),_transparent_35%)]" />
        <div className="mx-auto flex min-h-[56vh] sm:min-h-[64vh] w-full max-w-7xl items-center gap-6 px-4 py-12 sm:px-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center rounded-full border border-cyan-300/40 bg-white/10 px-4 py-2 text-xs font-medium text-cyan-100 backdrop-blur">
              Premium pre-owned cars • Fast delivery • Zero hassle
            </div>
            <h1 className="text-3xl font-black leading-tight text-white sm:text-4xl lg:text-6xl">
              Discover your <span className="text-cyan-300">next perfect ride</span>.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
              From curated cars to instant finance and doorstep delivery, everything feels effortless with Shree Mahadev Motors.
            </p>

            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <div className="grid gap-4 md:grid-cols-[1.8fr_1fr] lg:grid-cols-[2.2fr_0.8fr]">
                <input className="rounded-2xl border border-white/20 bg-white/95 px-4 py-3 text-sm text-slate-700 outline-none shadow-sm" placeholder="Search car or model" />
                <button className="rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">Search Now</button>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {budgetOptions.map((item) => (
                  <button
                    key={item}
                    onClick={() => setSelectedBudget(item)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                      selectedBudget === item
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-900'
                        : 'border-white/30 bg-white/80 text-slate-700 hover:border-cyan-300 hover:bg-cyan-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="/buy-cars" className="rounded-full bg-white px-6 py-3 font-semibold text-slate-900 transition hover:scale-105">Explore Cars</a>
              <a href="/sell-car" className="rounded-full border border-cyan-200/40 bg-cyan-500/20 px-6 py-3 font-semibold text-cyan-100 transition hover:bg-cyan-400/30">Sell Your Car</a>
            </div>
          </div>


        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-cyan-50 to-blue-50 p-8 shadow-lg shadow-cyan-100/50">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">Popular Brands</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">Trusted names in pre-owned cars</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Explore top brands handpicked for quality, reliability, and resale value.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {brands.map((brand, idx) => (
              <a
                key={brand.name}
                href={`/buy-cars/brand/${brand.name.toLowerCase()}`}
                className="group flex flex-col items-center justify-center gap-3 rounded-3xl border border-slate-200/80 bg-white/70 p-4 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-200 hover:shadow-lg"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-2 shadow-inner">
                  <img src={brand.logo} alt={`${brand.name} logo`} className="h-full w-full object-contain" />
                </div>
                <p className="font-semibold text-slate-800">{brand.name}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">Featured Cars</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Handpicked for you</h2>
          </div>
          <a href="/buy-cars" className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-50">View all</a>
        </div>

        <div className="mt-8 relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out md:grid md:grid-cols-3 md:gap-6 md:transform-none"
              style={{ transform: `translateX(-${featuredSlide * 100}%)` }}
            >
              {featuredCars.map((car) => (
                <div key={car.id} className="w-full flex-shrink-0 px-2 md:px-0">
                  <div className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br ${car.accent} p-6 shadow-lg shadow-slate-200/70 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40`}>
                    <div className="absolute -right-10 top-10 h-32 w-32 rounded-full bg-white/30 blur-3xl" />
                    <div className="relative flex items-center justify-between">
                      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm">{car.badge}</span>
                      <span className="text-sm font-semibold text-slate-900">Verified</span>
                    </div>
                    <div className="mt-5 overflow-hidden rounded-2xl bg-white/70 shadow-inner shadow-white/40">
                      <img
                        src={car.image}
                        alt={car.name}
                        loading="lazy"
                        decoding="async"
                        className="h-40 w-full object-cover object-center"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80';
                        }}
                      />
                    </div>
                    <h3 className="relative mt-5 text-xl font-semibold text-slate-950">{car.name}</h3>
                    <p className="relative mt-2 text-sm text-slate-700">{car.type}</p>
                    <div className="relative mt-6 flex items-center justify-between">
                      <span className="text-lg font-semibold text-slate-950">{car.price}</span>
                      <button className="rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm font-medium text-slate-900 transition group-hover:bg-white">View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:hidden absolute inset-y-0 left-0 flex items-center">
            <button onClick={() => setFeaturedSlide(s => (s === 0 ? featuredCars.length - 1 : s - 1))} className="p-2 bg-white/70 rounded-full shadow-md -ml-4">
              <ArrowLeft className="h-5 w-5 text-slate-700" />
            </button>
          </div>
          <div className="md:hidden absolute inset-y-0 right-0 flex items-center">
            <button onClick={() => setFeaturedSlide(s => (s === featuredCars.length - 1 ? 0 : s + 1))} className="p-2 bg-white/70 rounded-full shadow-md -mr-4">
              <ArrowRight className="h-5 w-5 text-slate-700" />
            </button>
          </div>
          <div className="md:hidden mt-6 flex justify-center gap-2">
            {featuredCars.map((_, i) => (
              <button key={i} onClick={() => setFeaturedSlide(i)} className={`h-2 w-2 rounded-full ${featuredSlide === i ? 'bg-cyan-500 scale-125' : 'bg-slate-300'} transition-all`}></button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-cyan-50 to-blue-50 p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">Latest Arrivals</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">New launch: Honda City ZX</h3>
              <p className="mt-3 text-slate-600">Freshly inspected, low mileage, and available with instant finance.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">Fresh SUVs under ₹15L</h3>
              <p className="mt-3 text-slate-600">Perfect for family use, city commuting, and weekend trips.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">Why Choose Shree Mahadev Motors</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">Your Satisfaction, Our Priority</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <div key={reason.text} className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <reason.icon className="h-10 w-10 text-cyan-600" strokeWidth={1.5} />
                <p className="text-sm font-semibold text-slate-800">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RecentlyViewed />

      <section className="mx-auto w-full max-w-none px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-orange-50 to-amber-50 p-8 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">EMI Calculator</p>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900">Plan your monthly budget</h3>
                    <p className="mt-3 text-slate-600">Check your EMI in seconds and discover flexible loan options.</p>
                </div>
                <div className="mt-6 lg:mt-0">
                    <div className="rounded-2xl bg-white p-4 text-center shadow-inner">
                        <p className="text-sm text-slate-600">Estimated EMI starts at</p>
                        <p className="text-2xl font-bold text-slate-900">₹18,500/month</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">Testimonials</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">What Our Customers Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            We take pride in our service. Here's what our happy customers have to say about their experience.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="flex flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <div className="flex-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400' : 'text-slate-300'}`} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-6 text-slate-700 before:content-['“'] after:content-['”']">{review.quote}</p>
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-slate-100 pt-6">
                <img className="h-12 w-12 rounded-full object-cover" src={review.image} alt={review.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://ui-avatars.com/api/?name=${review.name.replace(' ', '+')}&background=random`; }} />
                <div>
                  <p className="font-semibold text-slate-900">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-slate-900 to-cyan-900 p-8 text-white shadow-sm">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Get Our Mobile App</p>
              <h3 className="mt-3 text-3xl font-bold">Buy, sell, and finance right from your phone.</h3>
              <p className="mt-3 max-w-xl text-slate-300">Download the Shree Mahadev Motors app for instant updates, offers, and support.</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
              <button className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-slate-900">Download the App</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:p-12">
          <div className="grid gap-12 md:grid-cols-2 md:items-start">
            {/* Left side: Content & Accordion */}
            <div>
              <div className="max-w-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">FAQ</p>
                <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
                <p className="mt-4 text-slate-600">Find answers to common questions about buying, selling, and financing your car with Shree Mahadev Motors.</p>
              </div>
              <div className="mt-8 space-y-3">
                {faqs.map((item, index) => (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      activeFaq === index ? 'border-cyan-200 bg-cyan-50/30' : 'border-slate-200 bg-slate-50/70'
                    }`}
                  >
                    <button
                      onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold"
                    >
                      <p className={`transition-colors ${activeFaq === index ? 'text-cyan-700' : 'text-slate-900'}`}>{item.q.replace('AUTOX', 'Shree Mahadev Motors')}</p>
                      <ChevronDown
                        className={`h-5 w-5 flex-shrink-0 text-slate-500 transition-transform duration-300 ${
                          activeFaq === index ? 'rotate-180 text-cyan-600' : ''
                        }`}
                      />
                    </button>
                    <div className={`grid transition-all duration-300 ease-in-out ${activeFaq === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <p className="px-4 pb-4 text-sm text-slate-600">{item.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Image */}
            <div className="relative hidden h-96 md:block md:h-full md:min-h-[450px]">
              <div className="sticky top-28">
                <div className="relative h-full w-full overflow-hidden rounded-3xl border border-slate-100 shadow-lg">
                  {faqs.map((faq, index) => (
                    <img
                      key={index}
                      src={faq.image}
                      alt={faq.q}
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-in-out ${
                        index === (activeFaq ?? 0) ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
