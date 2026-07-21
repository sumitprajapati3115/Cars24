import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  MapPin,
  PhoneCall,
  Send,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Share2,
  ChevronDown,
  User,
  Sparkles,
  Globe2,
  Navigation,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  STATIC DATA                                                               */
/* -------------------------------------------------------------------------- */

const contactMethods = [
  {
    label: 'Owner',
    value: '9565501414 / 6393086769',
    sub: 'For high-priority concerns',
    icon: User,
    color: 'violet',
  },
  {
    label: 'Sales & Enquiries',
    value: '9120722010 / 9151378286 / 6307926907',
    sub: 'Mon – Sat, 9am – 7pm IST',
    icon: PhoneCall,
    color: 'emerald',
  },
  {
    label: 'Email Support',
    value: 'smahadevmotors@gmail.com',
    sub: 'Replies within 24 hours',
    icon: Mail,
    color: 'cyan',
  },
];

const socialLinks = [
  { icon: Share2, label: 'Instagram', color: 'pink' },
  { icon: Share2, label: 'Twitter / X', color: 'sky' },
  { icon: Share2, label: 'LinkedIn', color: 'blue' },
  { icon: Share2, label: 'YouTube', color: 'red' },
];

const officeHours = [
  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '10:00 AM – 4:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

const faqItems = [
  {
    q: 'How quickly will I get a response?',
    a: 'Our team typically replies within 24 hours on business days. Urgent queries via phone are handled the same day.',
  },
  {
    q: 'Do you offer on-site consultations?',
    a: 'Yes — for clients within Indore and nearby cities we can schedule an in-person visit after an initial call.',
  },
  {
    q: 'Can I request a custom project quote?',
    a: 'Absolutely. Mention your project scope in the message box below and our team will follow up with a tailored quote.',
  },
];

// Pins plotted on the stylized map, positioned with percentage coordinates
const mapPins = [
  { id: 1, label: 'Shree Mahadev Motors', top: '45%', left: '52%', color: 'cyan' },
  { id: 2, label: 'Design Studio', top: '30%', left: '68%', color: 'violet' },
  { id: 3, label: 'Client Lounge', top: '62%', left: '38%', color: 'emerald' },
  { id: 4, label: 'Media Lab', top: '25%', left: '30%', color: 'amber' },
];

const colorClasses = {
  cyan: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-600',
    ring: 'ring-cyan-200',
    solid: 'bg-cyan-500',
    glow: 'shadow-cyan-500/40',
    gradient: 'from-cyan-400 to-cyan-600',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    ring: 'ring-emerald-200',
    solid: 'bg-emerald-500',
    glow: 'shadow-emerald-500/40',
    gradient: 'from-emerald-400 to-emerald-600',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-600',
    ring: 'ring-violet-200',
    solid: 'bg-violet-500',
    glow: 'shadow-violet-500/40',
    gradient: 'from-violet-400 to-violet-600',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    ring: 'ring-amber-200',
    solid: 'bg-amber-500',
    glow: 'shadow-amber-500/40',
    gradient: 'from-amber-400 to-amber-600',
  },
  pink: { text: 'text-pink-600', bg: 'bg-pink-50' },
  sky: { text: 'text-sky-600', bg: 'bg-sky-50' },
  blue: { text: 'text-blue-600', bg: 'bg-blue-50' },
  red: { text: 'text-red-600', bg: 'bg-red-50' },
};

/* -------------------------------------------------------------------------- */
/*  SMALL PRESENTATIONAL SUBCOMPONENTS                                        */
/* -------------------------------------------------------------------------- */

const FloatingField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  as = 'input',
  rows,
  maxLength,
}) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const Component = as;

  return (
    <div className="relative">
      <Component
        name={name}
        type={as === 'input' ? type : undefined}
        rows={rows}
        value={value}
        maxLength={maxLength}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder=" "
        className={`peer w-full bg-slate-50 border rounded-2xl px-4 pt-6 pb-2 outline-none transition-all duration-300 resize-none
          ${error ? 'border-red-300 focus:ring-2 focus:ring-red-400' : 'border-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent'}
        `}
      />
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-semibold
          ${focused || hasValue ? 'top-2 text-[10px] uppercase tracking-widest text-cyan-600' : 'top-4 text-sm text-slate-400'}
        `}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-red-500">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
};

const FaqAccordionItem = ({ item, isOpen, onToggle }) => (
  <div className="border-b border-slate-100 last:border-none">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-4 py-4 text-left group"
    >
      <span className="font-bold text-slate-800 group-hover:text-cyan-600 transition-colors">
        {item.q}
      </span>
      <ChevronDown
        size={18}
        className={`shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-600' : ''}`}
      />
    </button>
    <div
      className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-4' : 'grid-rows-[0fr] opacity-0'}`}
      style={{ display: 'grid' }}
    >
      <div className="overflow-hidden">
        <p className="text-sm text-slate-500 leading-relaxed pr-6">{item.a}</p>
      </div>
    </div>
  </div>
);

const MapPinMarker = ({ pin, active, onHover, onLeave }) => {
  const c = colorClasses[pin.color];
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-full cursor-pointer"
      style={{ top: pin.top, left: pin.left }}
      onMouseEnter={() => onHover(pin.id)}
      onMouseLeave={onLeave}
    >
      <div className="relative flex flex-col items-center">
        {active === pin.id && (
          <div className="mb-2 whitespace-nowrap rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white shadow-lg animate-[fadeIn_0.15s_ease-out]">
            {pin.label}
            <div className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-slate-900" />
          </div>
        )}
        <span className={`absolute -bottom-1 h-3 w-3 rounded-full ${c.solid} opacity-40 animate-ping`} />
        <MapPin
          size={30}
          className={`${c.text} drop-shadow-lg transition-transform duration-200 ${active === pin.id ? 'scale-125 -translate-y-1' : ''}`}
          fill="currentColor"
          fillOpacity={0.15}
        />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  MAIN COMPONENT                                                            */
/* -------------------------------------------------------------------------- */

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [activePin, setActivePin] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => timeoutRef.current && clearTimeout(timeoutRef.current);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please tell us your name';
    if (!formData.email.trim()) {
      next.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      next.email = 'Enter a valid email address';
    }
    if (!formData.message.trim()) next.message = 'Tell us a bit about your inquiry';
    else if (formData.message.trim().length < 10) next.message = 'Message is a little short';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    timeoutRef.current = setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      timeoutRef.current = setTimeout(() => setStatus('idle'), 4000);
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />

      <main className="relative mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* --------------------------------------------------------------- */}
          {/* LEFT COLUMN — CONTACT INFO, OFFICE HOURS, SOCIALS               */}
          {/* --------------------------------------------------------------- */}
          <div className="lg:col-span-1 space-y-6">
            {contactMethods.map((item) => {
              const c = colorClasses[item.color];
              return (
                <div
                  key={item.label}
                  className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${c.bg} ${c.text} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon size={24} />
                  </div>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-widest">
                    {item.label}
                  </p>
                  <p className="text-slate-900 font-bold mt-1">{item.value}</p>
                  <p className="text-slate-400 text-xs font-medium mt-0.5">{item.sub}</p>
                </div>
              );
            })}

            <div
              key="address"
              className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <MapPin size={24} />
              </div>
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest">
                Our Location
              </p>
              <p className="text-slate-900 font-bold mt-1">Yamuna Road, Near Yamuna Bridge</p>
              <p className="text-slate-400 text-xs font-medium mt-0.5">Rajapur, Chitrakoot, UP</p>
            </div>
            {/* OFFICE HOURS CARD */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
                  <Clock size={18} />
                </div>
                <p className="text-slate-900 font-black text-sm uppercase tracking-widest">
                  Office Hours
                </p>
              </div>
              <ul className="space-y-2.5">
                {officeHours.map((row) => (
                  <li key={row.day} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 font-medium">{row.day}</span>
                    <span
                      className={`font-bold ${row.time === 'Closed' ? 'text-red-400' : 'text-slate-800'}`}
                    >
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIAL LINKS CARD */}
            <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-700 p-6 shadow-sm text-white">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={18} className="text-amber-300" />
                <p className="font-black text-sm uppercase tracking-widest">Follow Along</p>
              </div>
              <p className="text-slate-300 text-sm mb-5">
                Behind-the-scenes stories, launches, and community updates.
              </p>
              <div className="grid grid-cols-4 gap-3">
                {socialLinks.map((s) => (
                  <button
                    key={s.label}
                    title={s.label}
                    className="aspect-square rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                  >
                    <s.icon size={18} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* RIGHT COLUMN — FORM & MAP                                        */}
          {/* --------------------------------------------------------------- */}
          <div className="lg:col-span-2 grid gap-6">
            {/* FORM CARD */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-cyan-100 to-violet-100 blur-2xl" />

              <div className="relative">
                <h2 className="text-2xl font-black text-slate-900 mb-1 flex items-center gap-2">
                  <MessageSquare className="text-cyan-600" /> Send a Message
                </h2>
                <p className="text-slate-400 text-sm font-medium mb-6">
                  Fill out the form and our team will get back within one business day.
                </p>

                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center animate-[fadeIn_0.3s_ease-out]">
                      <CheckCircle2 size={32} />
                    </div>
                    <p className="text-slate-900 font-black text-lg">Message sent!</p>
                    <p className="text-slate-400 text-sm max-w-xs">
                      Thanks for reaching out — we'll be in your inbox shortly.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <FloatingField
                        label="Your Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                      />
                      <FloatingField
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                      />
                    </div>
                    <FloatingField
                      label="Subject (optional)"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    <FloatingField
                      label="How can we help?"
                      name="message"
                      as="textarea"
                      rows={4}
                      maxLength={500}
                      value={formData.message}
                      onChange={handleChange}
                      error={errors.message}
                    />
                    <div className="flex items-center justify-between -mt-1">
                      <span className="text-[11px] font-semibold text-slate-300">
                        {formData.message.length}/500
                      </span>
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={status === 'loading'}
                      className="mt-2 w-full md:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-70 transition-all shadow-lg shadow-slate-900/20"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={18} className="animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          <Send size={18} /> Send Inquiry
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ANIMATED PIN MAP */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-2 shadow-sm overflow-hidden relative">
              <div className="w-full h-72 rounded-[2rem] relative overflow-hidden bg-gradient-to-br from-cyan-50 via-slate-50 to-violet-50">
                {/* faux topographic grid lines */}
                <svg className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M40 0 L0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* faux winding road */}
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                  <path
                    d="M0 220 C 80 200, 120 260, 200 200 S 320 120, 400 140"
                    stroke="#e2e8f0"
                    strokeWidth="14"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 220 C 80 200, 120 260, 200 200 S 320 120, 400 140"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeDasharray="10 10"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>

                {mapPins.map((pin) => (
                  <MapPinMarker
                    key={pin.id}
                    pin={pin}
                    active={activePin}
                    onHover={setActivePin}
                    onLeave={() => setActivePin(null)}
                  />
                ))}

                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-4 py-2 shadow-sm">
                  <Navigation size={14} className="text-cyan-600" />
                  <span className="text-xs font-bold text-slate-700">Rajapur, Chitrakoot, UP</span>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-slate-900 text-white px-4 py-2 shadow-sm">
                  <Globe2 size={14} />
                  <span className="text-xs font-bold">4 locations nearby</span>
                </div>
              </div>
            </div>

            {/* FAQ CARD */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-2">Frequently Asked</h2>
              <p className="text-slate-400 text-sm font-medium mb-2">
                Quick answers before you reach out.
              </p>
              <div>
                {faqItems.map((item, idx) => (
                  <FaqAccordionItem
                    key={item.q}
                    item={item}
                    isOpen={openFaq === idx}
                    onToggle={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Contact;