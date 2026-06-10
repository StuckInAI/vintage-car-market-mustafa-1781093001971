import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useListings } from '@/hooks/useListings';
import CarCard from '@/components/common/CarCard';
import FilterSidebar from '@/components/common/FilterSidebar';
import { CarFilters, SortOption } from '@/types';
import { SlidersHorizontal, X } from 'lucide-react';

const defaultFilters: CarFilters = {
  make: '', model: '', yearMin: '', yearMax: '',
  priceMin: '', priceMax: '', mileageMax: '',
  condition: '', transmission: '', fuelType: '',
  bodyStyle: '', drivetrain: '', location: '',
  sort: 'newest' as SortOption,
};

export default function ListingsPage() {
  const { listings } = useListings();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<CarFilters>(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const s = searchParams.get('search');
    if (s) setSearchTerm(s);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...listings];

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.make.toLowerCase().includes(q) ||
        c.model.toLowerCase().includes(q) ||
        String(c.year).includes(q)
      );
    }
    if (filters.make) result = result.filter(c => c.make === filters.make);
    if (filters.model) result = result.filter(c => c.model.toLowerCase().includes(filters.model.toLowerCase()));
    if (filters.yearMin) result = result.filter(c => c.year >= parseInt(filters.yearMin));
    if (filters.yearMax) result = result.filter(c => c.year <= parseInt(filters.yearMax));
    if (filters.priceMin) result = result.filter(c => c.price >= parseInt(filters.priceMin));
    if (filters.priceMax) result = result.filter(c => c.price <= parseInt(filters.priceMax));
    if (filters.mileageMax) result = result.filter(c => c.mileage <= parseInt(filters.mileageMax));
    if (filters.condition) result = result.filter(c => c.condition === filters.condition);
    if (filters.transmission) result = result.filter(c => c.transmission === filters.transmission);
    if (filters.fuelType) result = result.filter(c => c.fuelType === filters.fuelType);
    if (filters.bodyStyle) result = result.filter(c => c.bodyStyle === filters.bodyStyle);
    if (filters.drivetrain) result = result.filter(c => c.drivetrain === filters.drivetrain);
    if (filters.location) result = result.filter(c => c.location.toLowerCase().includes(filters.location.toLowerCase()));

    switch (filters.sort) {
      case 'price_asc': result.sort((a, b) => a.price - b.price); break;
      case 'price_desc': result.sort((a, b) => b.price - a.price); break;
      case 'year_asc': result.sort((a, b) => a.year - b.year); break;
      case 'year_desc': result.sort((a, b) => b.year - a.year); break;
      case 'mileage_asc': result.sort((a, b) => a.mileage - b.mileage); break;
      case 'newest': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    }

    return result;
  }, [listings, filters, searchTerm]);

  // Group by make
  const makeGroups = useMemo(() => {
    const groups: Record<string, number> = {};
    listings.forEach(c => { groups[c.make] = (groups[c.make] || 0) + 1; });
    return Object.entries(groups).sort((a, b) => b[1] - a[1]);
  }, [listings]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Browse Vintage Cars</h1>
        <p className="text-gray-400">Discover exceptional classic vehicles from around the world</p>
      </div>

      {/* Search bar */}
      <div className="mb-6 flex gap-3">
        <input
          type="text"
          placeholder="Search make, model, year..."
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
          className="flex-1 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2"
          style={{ background: '#1A1A2E', border: '1px solid #C9A84C44', color: 'white' }}
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} className="px-3 py-2 rounded-lg text-gray-400 hover:text-white transition-colors" style={{ background: '#1A1A2E', border: '1px solid #C9A84C44' }}>
            <X size={16} />
          </button>
        )}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#C9A84C', color: '#0F0F1A' }}
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      {/* Make quick filters */}
      {makeGroups.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilters(f => ({ ...f, make: '' }))}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${!filters.make ? 'text-vccp-dark' : 'text-gray-400 border border-gray-600 hover:border-vccp-gold hover:text-vccp-gold'}`}
            style={!filters.make ? { background: '#C9A84C', color: '#0F0F1A' } : {}}
          >
            All ({listings.length})
          </button>
          {makeGroups.map(([make, count]) => (
            <button
              key={make}
              onClick={() => setFilters(f => ({ ...f, make: f.make === make ? '' : make }))}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all`}
              style={filters.make === make ? { background: '#C9A84C', color: '#0F0F1A' } : { border: '1px solid #C9A84C44', color: '#C9A84C88' }}
            >
              {make} ({count})
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-72 flex-shrink-0`}>
          <FilterSidebar filters={filters} onChange={setFilters} onReset={() => setFilters(defaultFilters)} />
        </div>

        {/* Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-sm">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} found</span>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🚗</div>
              <p className="text-gray-400 text-lg">No vehicles match your search</p>
              <button onClick={() => { setFilters(defaultFilters); setSearchTerm(''); }} className="mt-4 px-6 py-2 rounded-lg text-sm font-medium" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Clear All Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(car => <CarCard key={car.id} car={car} href={`/listings/${car.id}`} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
