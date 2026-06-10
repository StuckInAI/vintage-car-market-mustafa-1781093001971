import { CarFilters } from '@/types';
import { VINTAGE_MAKES } from '@/lib/mockData';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

type FilterSidebarProps = {
  filters: CarFilters;
  onChange: (f: CarFilters) => void;
  onReset: () => void;
};

const CONDITIONS = ['', 'Excellent', 'Good', 'Fair', 'Poor', 'For Parts'];
const TRANSMISSIONS = ['', 'Automatic', 'Manual', '4-Speed Manual', '5-Speed Manual', '3-Speed Automatic', 'Semi-Automatic'];
const FUELS = ['', 'Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Other'];
const BODY_STYLES = ['', 'Sedan', 'Coupe', 'Convertible', 'Station Wagon', 'SUV', 'Truck', 'Van', 'Roadster', 'Fastback', 'Hardtop', 'Cabriolet'];
const DRIVETRAINS = ['', 'RWD', 'FWD', 'AWD', '4WD'];

const labelClass = 'block text-xs font-semibold mb-1 tracking-wider';
const inputClass = 'w-full rounded px-2 py-1.5 text-sm text-white focus:outline-none focus:ring-1';
const inputStyle = { background: '#0F0F1A', border: '1px solid #C9A84C44', color: 'white' };

export default function FilterSidebar({ filters, onChange, onReset }: FilterSidebarProps) {
  const set = (key: keyof CarFilters, value: string) => onChange({ ...filters, [key]: value });

  return (
    <div className="rounded-xl p-4" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2" style={{ color: '#C9A84C' }}>
          <SlidersHorizontal size={16} />
          <span className="font-bold text-sm tracking-wider">FILTERS</span>
        </div>
        <button onClick={onReset} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>MAKE</label>
          <select className={inputClass} style={inputStyle} value={filters.make} onChange={e => set('make', e.target.value)}>
            <option value="">All Makes</option>
            {VINTAGE_MAKES.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>MODEL</label>
          <input className={inputClass} style={inputStyle} placeholder="Any model" value={filters.model} onChange={e => set('model', e.target.value)} />
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>YEAR RANGE</label>
          <div className="flex gap-2">
            <input className={inputClass} style={inputStyle} placeholder="From" type="number" value={filters.yearMin} onChange={e => set('yearMin', e.target.value)} />
            <input className={inputClass} style={inputStyle} placeholder="To" type="number" value={filters.yearMax} onChange={e => set('yearMax', e.target.value)} />
          </div>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>PRICE RANGE ($)</label>
          <div className="flex gap-2">
            <input className={inputClass} style={inputStyle} placeholder="Min" type="number" value={filters.priceMin} onChange={e => set('priceMin', e.target.value)} />
            <input className={inputClass} style={inputStyle} placeholder="Max" type="number" value={filters.priceMax} onChange={e => set('priceMax', e.target.value)} />
          </div>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>MAX MILEAGE</label>
          <input className={inputClass} style={inputStyle} placeholder="e.g. 100000" type="number" value={filters.mileageMax} onChange={e => set('mileageMax', e.target.value)} />
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>CONDITION</label>
          <select className={inputClass} style={inputStyle} value={filters.condition} onChange={e => set('condition', e.target.value)}>
            {CONDITIONS.map(c => <option key={c} value={c}>{c || 'Any Condition'}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>TRANSMISSION</label>
          <select className={inputClass} style={inputStyle} value={filters.transmission} onChange={e => set('transmission', e.target.value)}>
            {TRANSMISSIONS.map(t => <option key={t} value={t}>{t || 'Any Transmission'}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>FUEL TYPE</label>
          <select className={inputClass} style={inputStyle} value={filters.fuelType} onChange={e => set('fuelType', e.target.value)}>
            {FUELS.map(f => <option key={f} value={f}>{f || 'Any Fuel Type'}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>BODY STYLE</label>
          <select className={inputClass} style={inputStyle} value={filters.bodyStyle} onChange={e => set('bodyStyle', e.target.value)}>
            {BODY_STYLES.map(b => <option key={b} value={b}>{b || 'Any Body Style'}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>DRIVETRAIN</label>
          <select className={inputClass} style={inputStyle} value={filters.drivetrain} onChange={e => set('drivetrain', e.target.value)}>
            {DRIVETRAINS.map(d => <option key={d} value={d}>{d || 'Any Drivetrain'}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>LOCATION</label>
          <input className={inputClass} style={inputStyle} placeholder="City or State" value={filters.location} onChange={e => set('location', e.target.value)} />
        </div>

        <div>
          <label className={labelClass} style={{ color: '#C9A84C88' }}>SORT BY</label>
          <select className={inputClass} style={inputStyle} value={filters.sort} onChange={e => set('sort', e.target.value as any)}>
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="year_desc">Year: Newest First</option>
            <option value="year_asc">Year: Oldest First</option>
            <option value="mileage_asc">Mileage: Lowest First</option>
          </select>
        </div>
      </div>
    </div>
  );
}
