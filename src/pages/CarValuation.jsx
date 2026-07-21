import { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeft, Car, User, Tag, Calendar, Gauge, Fuel, Settings, Shield } from 'lucide-react';

// Mock data for form dropdowns
const carData = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'Wagon R', 'Alto', 'Dzire'],
  'Hyundai': ['i20', 'Creta', 'Verna', 'Venue', 'Grand i10'],
  'Tata': ['Nexon', 'Altroz', 'Harrier', 'Tiago', 'Punch'],
  'Honda': ['City', 'Amaze', 'Jazz', 'WR-V'],
  'Mahindra': ['XUV700', 'XUV300', 'Thar', 'Scorpio'],
  'Toyota': ['Fortuner', 'Innova Crysta', 'Glanza'],
};
const years = Array.from({ length: 15 }, (_, i) => new Date().getFullYear() - i);
const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric'];
const transmissions = ['Manual', 'Automatic'];
const owners = ['1st Owner', '2nd Owner', '3rd Owner', '4th+ Owner'];

const CustomSelect = ({ name, value, onChange, options, placeholder, icon: Icon, disabled = false }) => (
    <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            {Icon && <Icon className="h-5 w-5 text-slate-400" />}
        </div>
        <select
            name={name}
            value={value}
            onChange={onChange}
            required
            disabled={disabled}
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white p-3 pl-10 text-slate-700 outline-none focus:ring-2 focus:ring-cyan-200 disabled:bg-slate-50"
        >
            <option value="" disabled>{placeholder}</option>
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

const CustomInput = ({ name, type = 'text', value, onChange, placeholder, icon: Icon }) => (
    <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            {Icon && <Icon className="h-5 w-5 text-slate-400" />}
        </div>
        <input
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required
            className="w-full rounded-xl border border-slate-200 bg-white p-3 pl-10 outline-none focus:ring-2 focus:ring-cyan-200"
        />
    </div>
);

const CarValuation = () => {
  const [step, setStep] = useState(1);
  const [carDetails, setCarDetails] = useState({
    make: '',
    model: '',
    year: '',
    fuel: '',
    transmission: '',
    kms: '',
    owner: '',
    city: '',
    name: '',
    phone: '',
  });
  const [valuation, setValuation] = useState(null);

  const availableModels = useMemo(() => {
    return carDetails.make ? carData[carDetails.make] : [];
  }, [carDetails.make]);

  const handleNext = (e) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCarDetails((prev) => {
        const newState = { ...prev, [name]: value };
        // Reset model if make changes
        if (name === 'make') {
            newState.model = '';
        }
        return newState;
    });
  };

  const calculateValuation = (e) => {
    e.preventDefault();
    // More detailed mock valuation logic
    const basePrice = 800000;
    const yearEffect = (new Date().getFullYear() - parseInt(carDetails.year || new Date().getFullYear(), 10)) * 40000;
    const kmsEffect = parseInt(carDetails.kms || 0, 10) * 2.5;
    const ownerEffect = owners.indexOf(carDetails.owner) * 25000;
    
    let fuelEffect = 0;
    if (carDetails.fuel === 'Diesel') fuelEffect = -20000;
    if (carDetails.fuel === 'Electric') fuelEffect = 50000;

    const estimatedValue = Math.max(0, basePrice - yearEffect - kmsEffect - ownerEffect + fuelEffect);

    setValuation({
      lower: Math.round(estimatedValue * 0.92).toLocaleString('en-IN'),
      upper: Math.round(estimatedValue * 1.08).toLocaleString('en-IN'),
    });
    setStep(step + 1);
  };

  const resetForm = () => {
    setStep(1);
    setValuation(null);
    setCarDetails({
        make: '', model: '', year: '', fuel: '', transmission: '',
        kms: '', owner: '', city: '', name: '', phone: '',
    });
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <form onSubmit={handleNext} className="space-y-5">
            <h3 className="text-xl font-bold text-slate-800">Car Specifications</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <CustomSelect name="make" value={carDetails.make} onChange={handleChange} options={Object.keys(carData)} placeholder="Select Make" icon={Car} />
                <CustomSelect name="model" value={carDetails.model} onChange={handleChange} options={availableModels} placeholder="Select Model" icon={Car} disabled={!carDetails.make} />
                <CustomSelect name="year" value={carDetails.year} onChange={handleChange} options={years} placeholder="Manufacturing Year" icon={Calendar} />
                <CustomSelect name="fuel" value={carDetails.fuel} onChange={handleChange} options={fuelTypes} placeholder="Fuel Type" icon={Fuel} />
            </div>
            <CustomSelect name="transmission" value={carDetails.transmission} onChange={handleChange} options={transmissions} placeholder="Transmission" icon={Settings} />
            <CustomInput name="kms" type="number" value={carDetails.kms} onChange={handleChange} placeholder="KMs Driven" icon={Gauge} />
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600">Next <ArrowRight className="h-4 w-4" /></button>
          </form>
        );
      case 2:
        return (
          <form onSubmit={calculateValuation} className="space-y-5">
            <h3 className="text-xl font-bold text-slate-800">Ownership & Contact</h3>
            <CustomSelect name="owner" value={carDetails.owner} onChange={handleChange} options={owners} placeholder="Ownership" icon={Shield} />
            <CustomInput name="city" value={carDetails.city} onChange={handleChange} placeholder="City" icon={User} />
            <CustomInput name="name" value={carDetails.name} onChange={handleChange} placeholder="Your Name" icon={User} />
            <CustomInput name="phone" type="tel" value={carDetails.phone} onChange={handleChange} placeholder="Phone Number" icon={User} />
            <div className="flex gap-4 pt-2">
              <button type="button" onClick={handlePrev} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-200 py-3 font-semibold text-slate-700 transition hover:bg-slate-300"><ArrowLeft className="h-4 w-4" /> Back</button>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600">Get Valuation</button>
            </div>
          </form>
        );
      case 3:
        return (
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-800">Your Car's Estimated Value</h3>
            <div className="my-6 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-100 p-8 ring-1 ring-cyan-100">
              <p className="text-sm uppercase tracking-widest text-cyan-800">Estimated Price Range</p>
              <p className="my-2 text-4xl font-black text-cyan-900">₹{valuation.lower} - ₹{valuation.upper}</p>
              <div className="mt-4 text-left text-xs text-slate-600 space-y-1 bg-white/50 p-3 rounded-lg">
                <p><strong>Make:</strong> {carDetails.make}</p>
                <p><strong>Model:</strong> {carDetails.model} ({carDetails.year})</p>
                <p><strong>KMs:</strong> {Number(carDetails.kms).toLocaleString('en-IN')} km</p>
              </div>
              <p className="mt-4 text-xs text-slate-500">This is an estimate. The final price may vary after physical inspection by our experts.</p>
            </div>
            <button onClick={resetForm} className="w-full rounded-2xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600">Check Another Car</button>
          </div>
        );
      default: return null;
    }
  };

  const steps = [{ icon: Car, label: 'Car Details' }, { icon: User, label: 'Contact' }, { icon: Tag, label: 'Valuation' }];

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-8 shadow-xl">
          <ol className="mb-8 flex items-center justify-between">
            {steps.map((item, index) => (
              <li key={index} className="relative flex flex-col items-center text-center w-1/3">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full lg:h-14 lg:w-14 shrink-0 z-10 transition-colors duration-300 ${step > index ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <item.icon className="w-6 h-6 lg:w-7 lg:h-7" />
                </div>
                <p className={`mt-2 text-xs font-semibold sm:text-sm ${step > index ? 'text-cyan-600' : 'text-slate-500'}`}>{item.label}</p>
                {index < steps.length - 1 && (
                    <div className="absolute top-6 lg:top-7 left-1/2 w-full h-0.5 bg-slate-200">
                        <div className={`h-full bg-cyan-500 transition-all duration-300 ${step > index + 1 || (step === index + 1) ? 'w-full' : 'w-0'}`}></div>
                    </div>
                )}
              </li>
            ))}
          </ol>
          {renderStepContent()}
        </div>
      </div>
    </div>
  );
};

export default CarValuation;