const PageHeader = ({ title, subtitle, imageUrl, badge }) => {
  const defaultImages = {
    cars: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80',
    sell: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80',
    finance: 'https://img.republicworld.com/all_images/car-loan-1747907934563-16_9.webp?w=1280&h=720&q=75&format=webp',
    services: 'https://images.unsplash.com/photo-1549925242-14b89a3622a5?auto=format&fit=crop&w=1600&q=80',
    about: 'https://images.unsplash.com/photo-1529603228-356437252585?auto=format&fit=crop&w=1600&q=80',
    contact: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80',
    default: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=80',
  };

  let finalImage = imageUrl;
  if (!finalImage && title) {
    const t = title.toLowerCase();
    if (t.includes('finance') || t.includes('emi') || t.includes('loan')) finalImage = defaultImages.finance;
    else if (t.includes('sell') || t.includes('valuation') || t.includes('inspection')) finalImage = defaultImages.sell;
    else if (t.includes('service')) finalImage = defaultImages.services;
    else if (t.includes('about')) finalImage = defaultImages.about;
    else if (t.includes('contact')) finalImage = defaultImages.contact;
    else if (t.includes('car') || t.includes('cars') || t.includes('buy')) finalImage = defaultImages.cars;
    else finalImage = defaultImages.default;
  }

  const t = title ? title.toLowerCase() : '';
  let overlayClass = 'bg-slate-950/10';
  if (t.includes('car loan')) {
    overlayClass = 'bg-transparent';
  } else if (t.includes('finance') || t.includes('loan') || t.includes('insurance') || t.includes('sell') || t.includes('premium') || t.includes('buy')) {
    overlayClass = 'bg-slate-950/20';
  }

  return (
    <div className="relative isolate overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24">
      <img
        src={finalImage}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-100 brightness-[0.85]"
      />
      <div className={`absolute inset-0 z-0 ${overlayClass}`} />
      <div
        className="absolute inset-x-0 -top-28 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-56 lg:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {badge && (
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-100 backdrop-blur-sm">
              {badge}
            </span>
          )}
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 text-base leading-7 text-gray-300 sm:text-lg">{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;