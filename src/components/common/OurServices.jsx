import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ShieldCheck, UserCheck, Calendar, Clock, MapPin, Car, Phone, User, ArrowRight, Award, GitCommitHorizontal, Sparkles, PaintRoller, Battery, Wind, Droplets } from 'lucide-react';
 

const servicesList = [
  { name: 'Periodic Service', icon: Clock, desc: 'Keep your car running smoothly with our comprehensive periodic maintenance.' },
  { name: 'Denting & Painting', icon: PaintRoller, desc: 'Restore your car\'s showroom look with expert denting and painting services.' },
  { name: 'AC Service & Repair', icon: Wind, desc: 'Stay cool with our complete AC check-up, gas refill, and repair services.' },
  { name: 'Battery Replacement', icon: Battery, desc: 'Get genuine, long-lasting batteries with on-the-spot installation.' },
  { name: 'Tyres & Wheel Care', icon: GitCommitHorizontal, desc: 'Ensure safety with wheel alignment, balancing, and top brand tyre replacements.' },
  { name: 'Detailing Services', icon: Sparkles, desc: 'Deep cleaning, polishing, and ceramic coating to make your car shine like new.' },
  { name: 'General Repairs', icon: Wrench, desc: 'From engine troubles to suspension issues, our experts can fix it all.' },
  { name: 'Car Wash & Spa', icon: Droplets, desc: 'A thorough wash and interior spa to keep your car fresh and clean.' },
];

const whyChooseUs = [
    { title: 'Certified Technicians', description: 'Our team consists of highly trained and certified professionals.', icon: Award },
    { title: 'Genuine Parts', description: 'We use only OEM-approved, genuine parts for all repairs and services.', icon: ShieldCheck },
    { title: 'Transparent Pricing', description: 'Get a detailed and upfront cost estimate before we begin any work. No hidden charges.', icon: UserCheck },
    { title: 'Free Pickup & Drop', description: 'Enjoy the convenience of our complimentary pickup and drop-off service.', icon: Car },
];

const OurServices = () => {
  return (
    <div className="bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Services Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">What We Offer</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              From routine maintenance to major repairs, we've got you covered.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {servicesList.map((service) => (
              <div key={service.name} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-cyan-200">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 transition-colors group-hover:bg-cyan-100">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">{service.name}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mt-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">The AUTOX Advantage</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
                    Why millions of car owners trust us with their vehicles.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {whyChooseUs.map((benefit) => (
                    <div key={benefit.title} className="bg-white p-8 rounded-3xl border border-slate-100">
                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                            <benefit.icon size={28} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                        <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* CTA Section */}
        <section className="mt-24">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 to-cyan-950 p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-3xl font-bold text-white">Ready for a Service?</h3>
                <p className="mt-3 max-w-xl text-cyan-100">
                  Book your next car service online in just a few clicks. It's fast, easy, and convenient.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link to="/services/booking" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-cyan-400">
                  Book Now
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-full bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OurServices;