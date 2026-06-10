import { Link } from 'react-router-dom';
import { MapPin, Gauge, Calendar, Fuel } from 'lucide-react';
import { CarListing } from '@/types';

type CarCardProps = { car: CarListing; href: string };

export default function CarCard({ car, href }: CarCardProps) {
  const img = car.images && car.images[0] ? car.images[0] : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80';

  return (
    <Link to={href} className="block group">
      <div className="rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl" style={{ background: 'linear-gradient(135deg, #1E1E35 0%, #252540 100%)', border: '1px solid #C9A84C33' }}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={img}
            alt={car.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded text-xs font-semibold" style={{ background: '#C9A84C', color: '#0F0F1A' }}>
              {car.year}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <span className={`px-2 py-1 rounded text-xs font-semibold ${
              car.condition === 'Excellent' ? 'bg-green-600' :
              car.condition === 'Good' ? 'bg-blue-600' :
              car.condition === 'Fair' ? 'bg-yellow-600' : 'bg-red-600'
            } text-white`}>
              {car.condition}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-white text-base mb-1 truncate group-hover:text-vccp-gold transition-colors">{car.title}</h3>
          <div className="text-2xl font-bold mb-3" style={{ color: '#C9A84C' }}>
            ${car.price.toLocaleString()}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <Gauge size={12} />
              <span>{car.mileage.toLocaleString()} mi</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel size={12} />
              <span>{car.fuelType}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={12} />
              <span className="truncate">{car.location}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
