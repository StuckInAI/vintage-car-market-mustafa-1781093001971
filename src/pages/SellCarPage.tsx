import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useListings } from '@/hooks/useListings';
import { CarListing, CarCondition, CarTransmission, CarFuelType, CarBodyStyle, CarDrivetrain } from '@/types';
import { generateId } from '@/lib/storage';
import { VINTAGE_MAKES } from '@/lib/mockData';
import { CheckCircle, Upload } from 'lucide-react';

const inputClass = 'w-full rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2';
const inputStyle = { background: '#0F0F1A', border: '1px solid #C9A84C44', color: 'white' };
const labelClass = 'block text-xs font-semibold mb-1.5 tracking-wider';
const labelStyle = { color: '#C9A84C88' };

const CONDITIONS: CarCondition[] = ['Excellent', 'Good', 'Fair', 'Poor', 'For Parts'];
const TRANSMISSIONS: CarTransmission[] = ['Automatic', 'Manual', '4-Speed Manual', '5-Speed Manual', '3-Speed Automatic', 'Semi-Automatic'];
const FUELS: CarFuelType[] = ['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Other'];
const BODY_STYLES: CarBodyStyle[] = ['Sedan', 'Coupe', 'Convertible', 'Station Wagon', 'SUV', 'Truck', 'Van', 'Roadster', 'Fastback', 'Hardtop', 'Cabriolet'];
const DRIVETRAINS: CarDrivetrain[] = ['RWD', 'FWD', 'AWD', '4WD'];
const FEATURES_LIST = [
  'Air Conditioning', 'Power Steering', 'Power Brakes', 'Power Windows', 'Power Locks',
  'AM/FM Radio', '8-Track Player', 'Cassette Player', 'CD Player', 'Bluetooth',
  'Chrome Package', 'Continental Kit', 'Rally Wheels', 'Wire Wheels', 'Alloy Wheels',
  'Dual Exhaust', 'Numbers Matching', 'Matching Numbers Engine', 'Original Paint',
  'Recent Restoration', 'Frame-Off Restoration', 'Show Quality', 'Driver Quality',
  'Convertible Top', 'Hardtop Included', 'Sun Roof', 'T-Tops',
  'Original Interior', 'Bucket Seats', 'Bench Seats', 'Leather Interior',
  'Tinted Windows', 'Running Boards', 'Fender Skirts', 'Dual Mirrors',
  'Heritage Certificate', 'Documented History', 'Original Window Sticker', 'Matching Numbers',
];

type FormData = Omit<CarListing, 'id' | 'createdAt' | 'userId' | 'status'>;

export default function SellCarPage() {
  const { addListing } = useListings();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    title: '',
    make: '',
    model: '',
    year: 1965,
    price: 0,
    mileage: 0,
    condition: 'Good',
    transmission: 'Manual',
    fuelType: 'Gasoline',
    bodyStyle: 'Sedan',
    drivetrain: 'RWD',
    exteriorColor: '',
    interiorColor: '',
    engineSize: '',
    horsepower: 0,
    doors: 2,
    vin: '',
    location: '',
    description: '',
    features: [],
    images: [],
    sellerName: '',
    sellerPhone: '',
    sellerEmail: '',
  });

  const set = (key: keyof FormData, value: any) => setForm(f => ({ ...f, [key]: value }));

  const toggleFeature = (feature: string) => {
    setForm(f => ({
      ...f,
      features: f.features.includes(feature)
        ? f.features.filter(x => x !== feature)
        : [...f.features, feature],
    }));
  };

  const handleSubmit = () => {
    const title = form.title || `${form.year} ${form.make} ${form.model}`;
    const listing: CarListing = {
      ...form,
      title,
      id: generateId(),
      status: 'active',
      createdAt: new Date().toISOString(),
      userId: 'anonymous',
      images: form.images.length > 0 ? form.images : ['https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80'],
    };
    addListing(listing);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: '#27AE6022' }}>
          <CheckCircle size={40} style={{ color: '#27AE60' }} />
        </div>
        <h2 className="text-3xl font-bold mb-4" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Listing Submitted!</h2>
        <p className="text-gray-400 mb-8">Your vehicle has been listed on VCCP. Buyers can now find your listing.</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => navigate('/listings')} className="px-6 py-3 rounded-lg font-semibold" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Browse Listings</button>
          <button onClick={() => { setSubmitted(false); setStep(1); setForm({ title: '', make: '', model: '', year: 1965, price: 0, mileage: 0, condition: 'Good', transmission: 'Manual', fuelType: 'Gasoline', bodyStyle: 'Sedan', drivetrain: 'RWD', exteriorColor: '', interiorColor: '', engineSize: '', horsepower: 0, doors: 2, vin: '', location: '', description: '', features: [], images: [], sellerName: '', sellerPhone: '', sellerEmail: '' }); }} className="px-6 py-3 rounded-lg font-semibold border" style={{ borderColor: '#C9A84C', color: '#C9A84C' }}>List Another</button>
        </div>
      </div>
    );
  }

  const steps = ['Vehicle Info', 'Details', 'Features', 'Seller Info'];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-2" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>List Your Classic Car</h1>
      <p className="text-gray-400 mb-8">Fill in the details about your vehicle to reach thousands of collectors.</p>

      {/* Step indicator */}
      <div className="flex items-center mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer"
              style={step > i + 1 ? { background: '#27AE60', color: 'white' } : step === i + 1 ? { background: '#C9A84C', color: '#0F0F1A' } : { background: '#252540', color: '#666' }}
              onClick={() => i + 1 < step && setStep(i + 1)}
            >
              {step > i + 1 ? '✓' : i + 1}
            </div>
            <div className="text-xs ml-2 hidden sm:block" style={{ color: step === i + 1 ? '#C9A84C' : '#666' }}>{s}</div>
            {i < steps.length - 1 && <div className="flex-1 h-px mx-2" style={{ background: step > i + 1 ? '#C9A84C44' : '#333' }} />}
          </div>
        ))}
      </div>

      <div className="p-6 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Step 1: Vehicle Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} style={labelStyle}>MAKE *</label>
                <select className={inputClass} style={inputStyle} value={form.make} onChange={e => set('make', e.target.value)}>
                  <option value="">Select Make</option>
                  {VINTAGE_MAKES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>MODEL *</label>
                <input className={inputClass} style={inputStyle} placeholder="e.g. Mustang" value={form.model} onChange={e => set('model', e.target.value)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>YEAR *</label>
                <input className={inputClass} style={inputStyle} type="number" min="1900" max="2000" value={form.year} onChange={e => set('year', parseInt(e.target.value) || 1965)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>ASKING PRICE ($) *</label>
                <input className={inputClass} style={inputStyle} type="number" placeholder="0" value={form.price || ''} onChange={e => set('price', parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>MILEAGE</label>
                <input className={inputClass} style={inputStyle} type="number" placeholder="0" value={form.mileage || ''} onChange={e => set('mileage', parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>CONDITION *</label>
                <select className={inputClass} style={inputStyle} value={form.condition} onChange={e => set('condition', e.target.value as CarCondition)}>
                  {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>BODY STYLE</label>
                <select className={inputClass} style={inputStyle} value={form.bodyStyle} onChange={e => set('bodyStyle', e.target.value as CarBodyStyle)}>
                  {BODY_STYLES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>LOCATION *</label>
                <input className={inputClass} style={inputStyle} placeholder="City, State" value={form.location} onChange={e => set('location', e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass} style={labelStyle}>LISTING TITLE (optional — auto-generated if blank)</label>
              <input className={inputClass} style={inputStyle} placeholder={`${form.year} ${form.make} ${form.model}`} value={form.title} onChange={e => set('title', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} style={labelStyle}>DESCRIPTION *</label>
              <textarea
                className={inputClass}
                style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
                placeholder="Describe the vehicle's history, condition, notable features..."
                value={form.description}
                onChange={e => set('description', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} style={labelStyle}>IMAGE URL (optional)</label>
              <input className={inputClass} style={inputStyle} placeholder="https://example.com/car-photo.jpg" value={form.images[0] || ''} onChange={e => set('images', e.target.value ? [e.target.value] : [])} />
              <p className="text-xs text-gray-500 mt-1">Paste a direct image URL. Leave blank to use a placeholder.</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Step 2: Technical Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} style={labelStyle}>TRANSMISSION</label>
                <select className={inputClass} style={inputStyle} value={form.transmission} onChange={e => set('transmission', e.target.value as CarTransmission)}>
                  {TRANSMISSIONS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>FUEL TYPE</label>
                <select className={inputClass} style={inputStyle} value={form.fuelType} onChange={e => set('fuelType', e.target.value as CarFuelType)}>
                  {FUELS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>DRIVETRAIN</label>
                <select className={inputClass} style={inputStyle} value={form.drivetrain} onChange={e => set('drivetrain', e.target.value as CarDrivetrain)}>
                  {DRIVETRAINS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>ENGINE SIZE</label>
                <input className={inputClass} style={inputStyle} placeholder="e.g. 350 V8, 3.8L XK6" value={form.engineSize} onChange={e => set('engineSize', e.target.value)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>HORSEPOWER</label>
                <input className={inputClass} style={inputStyle} type="number" placeholder="0" value={form.horsepower || ''} onChange={e => set('horsepower', parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>DOORS</label>
                <select className={inputClass} style={inputStyle} value={form.doors} onChange={e => set('doors', parseInt(e.target.value))}>
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>EXTERIOR COLOR</label>
                <input className={inputClass} style={inputStyle} placeholder="e.g. Highland Green" value={form.exteriorColor} onChange={e => set('exteriorColor', e.target.value)} />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>INTERIOR COLOR</label>
                <input className={inputClass} style={inputStyle} placeholder="e.g. Black Leather" value={form.interiorColor} onChange={e => set('interiorColor', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} style={labelStyle}>VIN NUMBER</label>
                <input className={inputClass} style={inputStyle} placeholder="Vehicle Identification Number" value={form.vin} onChange={e => set('vin', e.target.value)} />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Step 3: Features & Options</h2>
            <p className="text-gray-400 text-sm mb-4">Select all features that apply to your vehicle:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FEATURES_LIST.map(feature => (
                <button
                  key={feature}
                  type="button"
                  onClick={() => toggleFeature(feature)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs text-left transition-all"
                  style={form.features.includes(feature)
                    ? { background: '#C9A84C22', border: '1px solid #C9A84C', color: '#C9A84C' }
                    : { background: '#252540', border: '1px solid #C9A84C22', color: '#999' }
                  }
                >
                  <span>{form.features.includes(feature) ? '✓' : '+'}</span>
                  {feature}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Step 4: Your Contact Information</h2>
            <div>
              <label className={labelClass} style={labelStyle}>YOUR NAME / DEALER NAME *</label>
              <input className={inputClass} style={inputStyle} placeholder="John Smith or Classic Cars LLC" value={form.sellerName} onChange={e => set('sellerName', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} style={labelStyle}>PHONE NUMBER</label>
              <input className={inputClass} style={inputStyle} placeholder="(555) 000-0000" value={form.sellerPhone} onChange={e => set('sellerPhone', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} style={labelStyle}>EMAIL ADDRESS</label>
              <input className={inputClass} style={inputStyle} type="email" placeholder="you@email.com" value={form.sellerEmail} onChange={e => set('sellerEmail', e.target.value)} />
            </div>

            {/* Summary */}
            <div className="mt-6 p-4 rounded-xl" style={{ background: '#252540', border: '1px solid #C9A84C22' }}>
              <h3 className="font-bold mb-3" style={{ color: '#C9A84C' }}>Listing Summary</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-gray-400">Vehicle:</div><div className="text-white">{form.year} {form.make} {form.model}</div>
                <div className="text-gray-400">Price:</div><div className="text-white">${form.price.toLocaleString()}</div>
                <div className="text-gray-400">Condition:</div><div className="text-white">{form.condition}</div>
                <div className="text-gray-400">Location:</div><div className="text-white">{form.location}</div>
                <div className="text-gray-400">Features:</div><div className="text-white">{form.features.length} selected</div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setStep(s => s - 1)}
            disabled={step === 1}
            className="px-6 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ border: '1px solid #C9A84C44', color: '#C9A84C' }}
          >
            Previous
          </button>
          {step < 4 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: '#C9A84C', color: '#0F0F1A' }}
            >
              Next <Upload size={14} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: '#C9A84C', color: '#0F0F1A' }}
            >
              <CheckCircle size={14} /> Submit Listing
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
