import { useParams, Link } from 'react-router-dom';
import { useListings } from '@/hooks/useListings';
import { MapPin, Phone, Mail, Gauge, Calendar, Fuel, Car, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { listings } = useListings();
  const car = listings.find(c => c.id === id);

  if (!car) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-gray-400 text-xl">Listing not found</p>
        <Link to="/listings" className="mt-4 inline-block px-6 py-2 rounded-lg text-sm font-medium" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Back to Listings</Link>
      </div>
    );
  }

  const img = car.images && car.images[0] ? car.images[0] : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80';

  const specs = [
    { label: 'Make', value: car.make },
    { label: 'Model', value: car.model },
    { label: 'Year', value: car.year },
    { label: 'Mileage', value: `${car.mileage.toLocaleString()} miles` },
    { label: 'Condition', value: car.condition },
    { label: 'Transmission', value: car.transmission },
    { label: 'Fuel Type', value: car.fuelType },
    { label: 'Body Style', value: car.bodyStyle },
    { label: 'Drivetrain', value: car.drivetrain },
    { label: 'Engine', value: car.engineSize },
    { label: 'Horsepower', value: `${car.horsepower} hp` },
    { label: 'Doors', value: car.doors },
    { label: 'Exterior Color', value: car.exteriorColor },
    { label: 'Interior Color', value: car.interiorColor },
    { label: 'VIN', value: car.vin },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/listings" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image */}
          <div className="rounded-xl overflow-hidden mb-6" style={{ border: '1px solid #C9A84C33' }}>
            <img src={img} alt={car.title} className="w-full h-80 object-cover" />
          </div>

          {/* Title & Price */}
          <div className="mb-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>{car.title}</h1>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <span className="flex items-center gap-1"><MapPin size={14} />{car.location}</span>
                  <span className="flex items-center gap-1"><Gauge size={14} />{car.mileage.toLocaleString()} mi</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold" style={{ color: '#C9A84C' }}>${car.price.toLocaleString()}</div>
                <span className={`px-3 py-1 rounded text-sm font-semibold ${
                  car.condition === 'Excellent' ? 'bg-green-600' :
                  car.condition === 'Good' ? 'bg-blue-600' : 'bg-yellow-600'
                } text-white`}>{car.condition}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 rounded-xl mb-6" style={{ background: '#1A1A2E', border: '1px solid #C9A84C22' }}>
            <h2 className="text-lg font-bold mb-3" style={{ color: '#C9A84C' }}>Description</h2>
            <p className="text-gray-300 leading-relaxed">{car.description}</p>
          </div>

          {/* Specs */}
          <div className="p-6 rounded-xl mb-6" style={{ background: '#1A1A2E', border: '1px solid #C9A84C22' }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Vehicle Specifications</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {specs.map(s => (
                <div key={s.label} className="p-3 rounded-lg" style={{ background: '#252540' }}>
                  <div className="text-xs text-gray-500 mb-1">{s.label}</div>
                  <div className="text-sm font-semibold text-white">{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          {car.features.length > 0 && (
            <div className="p-6 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C22' }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Features & Options</h2>
              <div className="grid grid-cols-2 gap-2">
                {car.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle size={14} style={{ color: '#C9A84C' }} /> {f}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Stats */}
          <div className="p-5 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
            <h3 className="font-bold mb-4" style={{ color: '#C9A84C' }}>Quick Stats</h3>
            <div className="space-y-3">
              {[
                { icon: Calendar, label: 'Year', value: car.year },
                { icon: Gauge, label: 'Mileage', value: `${car.mileage.toLocaleString()} mi` },
                { icon: Car, label: 'Engine', value: car.engineSize },
                { icon: Fuel, label: 'Fuel', value: car.fuelType },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-400 text-sm"><Icon size={14} />{label}</div>
                  <div className="text-white text-sm font-semibold">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Seller Contact */}
          <div className="p-5 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
            <h3 className="font-bold mb-4" style={{ color: '#C9A84C' }}>Contact Seller</h3>
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-2" style={{ background: '#C9A84C22', color: '#C9A84C' }}>
                {car.sellerName.charAt(0)}
              </div>
              <div className="font-semibold text-white">{car.sellerName}</div>
            </div>
            <div className="space-y-3">
              <a href={`tel:${car.sellerPhone}`} className="flex items-center gap-3 p-3 rounded-lg text-sm text-gray-300 hover:text-white transition-colors" style={{ background: '#252540' }}>
                <Phone size={16} style={{ color: '#C9A84C' }} />{car.sellerPhone}
              </a>
              <a href={`mailto:${car.sellerEmail}`} className="flex items-center gap-3 p-3 rounded-lg text-sm text-gray-300 hover:text-white transition-colors" style={{ background: '#252540' }}>
                <Mail size={16} style={{ color: '#C9A84C' }} />{car.sellerEmail}
              </a>
            </div>
            <button className="w-full mt-4 py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90" style={{ background: '#C9A84C', color: '#0F0F1A' }}>
              Send Inquiry
            </button>
          </div>

          <div className="p-4 rounded-xl text-xs text-gray-500 text-center" style={{ background: '#1A1A2E', border: '1px solid #C9A84C22' }}>
            Listed on {new Date(car.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  );
}
