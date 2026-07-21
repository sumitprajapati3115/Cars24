import React, { useState } from 'react';
import {
  FaCar,
  FaShieldAlt,
  FaDollarSign,
  FaClipboardCheck,
  FaHeadset,
  FaStar,
  FaArrowRight,
} from 'react-icons/fa';

const WhyChooseUs = () => {
  const [imgError, setImgError] = useState(false);

  const imageUrl =
    'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1200';

  const features = [
    {
      id: 1,
      icon: FaCar,
      title: 'Wide Range of Cars',
      description:
        'Browse verified cars across multiple brands, budgets, and categories in one place.',
    },
    {
      id: 2,
      icon: FaShieldAlt,
      title: 'Trusted Listings',
      description:
        'Every listing is checked to help you find safe, genuine, and reliable options.',
    },
    {
      id: 3,
      icon: FaDollarSign,
      title: 'Best Price Deals',
      description:
        'Get competitive prices with transparent information and no hidden surprises.',
    },
    {
      id: 4,
      icon: FaClipboardCheck,
      title: 'Easy Process',
      description:
        'From search to shortlisting, the process stays simple, fast, and user-friendly.',
    },
    {
      id: 5,
      icon: FaHeadset,
      title: 'Support Team',
      description:
        'Our support team is available to help with queries, guidance, and next steps.',
    },
    {
      id: 6,
      icon: FaStar,
      title: 'Premium Experience',
      description:
        'Enjoy a smooth, modern, and premium experience on every visit.',
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-wide text-sm">
              FAQ / Why Choose Us
            </p>

            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-slate-600 text-base sm:text-lg leading-7">
              Find answers to common questions about buying, selling, and financing
              your car with AUTOX.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg"
              >
                Learn More
                <FaArrowRight size={14} />
              </a>
            </div>
          </div>

          <div className="relative">
            {!imgError ? (
              <img
                src={imageUrl}
                alt="Car showroom"
                className="w-full rounded-3xl object-cover shadow-2xl"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex min-h-[420px] items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-slate-100 shadow-2xl">
                <div className="text-center px-6">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white">
                    <FaCar size={34} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">AUTOX</h3>
                  <p className="mt-2 text-slate-600">
                    Image load nahi hui, fallback content show ho raha hai.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;