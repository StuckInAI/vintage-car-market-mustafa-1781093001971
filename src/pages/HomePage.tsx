import { Link } from 'react-router-dom';
import { useListings } from '@/hooks/useListings';
import { useAuctions } from '@/hooks/useAuctions';
import CarCard from '@/components/common/CarCard';
import AuctionCard from '@/components/common/AuctionCard';
import VCCPLogo from '@/components/common/VCCPLogo';
import { Search, Gavel, ArrowRight, Shield, Award, Zap } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const { listings } = useListings();
  const { auctions } = useAuctions();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const featuredListings = listings.slice(0, 3);
  const liveAuctions = auctions.filter(a => a.status === 'live').slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/listings?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 60%, #0F0F1A 100%)', minHeight: '600px' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 50%), radial-gradient(circle at 80% 20%, #E8C96D 0%, transparent 40%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="flex justify-center mb-6">
            <VCCPLogo size={80} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-widest mb-4" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>VCCP</h1>
          <p className="text-lg md:text-xl tracking-[0.3em] mb-2" style={{ color: '#E8C96D' }}>VINTAGE CAR COLLECTOR PORTAL</p>
          <p className="text-gray-400 text-base md:text-lg mb-10 max-w-2xl mx-auto">
            The premier destination for buying, selling, and auctioning exceptional vintage and classic automobiles.
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-10">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by make, model, or year..."
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-white focus:outline-none focus:ring-2"
                  style={{ background: '#1A1A2E', border: '1px solid #C9A84C44', color: 'white' }}
                />
              </div>
              <button type="submit" className="px-6 py-3 rounded-lg font-semibold transition-all hover:opacity-90" style={{ background: '#C9A84C', color: '#0F0F1A' }}>
                Search
              </button>
            </div>
          </form>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/listings" className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all hover:opacity-90" style={{ background: '#C9A84C', color: '#0F0F1A' }}>
              <Search size={18} /> Browse Cars
            </Link>
            <Link to="/auction" className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border transition-all hover:bg-white/5" style={{ borderColor: '#C9A84C', color: '#C9A84C' }}>
              <Gavel size={18} /> Live Auctions
            </Link>
            <Link to="/sell" className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border transition-all hover:bg-white/5" style={{ borderColor: '#C9A84C88', color: '#E8C96D' }}>
              List Your Car
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#0A0A14', borderTop: '1px solid #C9A84C22', borderBottom: '1px solid #C9A84C22' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: listings.length + '+', label: 'Cars Listed' },
              { value: auctions.length + '+', label: 'Auctions' },
              { value: '50+', label: 'Makes Available' },
              { value: '1920s+', label: 'Era Coverage' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-3xl font-bold" style={{ color: '#C9A84C' }}>{stat.value}</div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Auctions */}
      {liveAuctions.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-red-500 auction-pulse" />
                <span className="text-xs font-bold tracking-wider text-red-400">LIVE NOW</span>
              </div>
              <h2 className="text-3xl font-bold" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Active Auctions</h2>
            </div>
            <Link to="/auction" className="flex items-center gap-1 text-sm hover:text-white transition-colors" style={{ color: '#C9A84C' }}>
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {liveAuctions.map(a => <AuctionCard key={a.id} auction={a} />)}
          </div>
        </section>
      )}

      {/* Featured Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Featured Classics</h2>
          <Link to="/listings" className="flex items-center gap-1 text-sm hover:text-white transition-colors" style={{ color: '#C9A84C' }}>
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredListings.map(car => <CarCard key={car.id} car={car} href={`/listings/${car.id}`} />)}
        </div>
      </section>

      {/* Features */}
      <section style={{ background: '#1A1A2E', borderTop: '1px solid #C9A84C22', borderBottom: '1px solid #C9A84C22' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Why Choose VCCP?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Trusted Platform', desc: 'All listings are manually reviewed. Your transaction is safe with our secure platform.' },
              { icon: Award, title: 'Expert Curation', desc: 'Our team of vintage car experts helps ensure accurate descriptions and fair pricing.' },
              { icon: Zap, title: 'Live Auctions', desc: 'Real-time auction platform with countdown timers, live bidding, and reserve prices.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 rounded-xl" style={{ background: '#252540', border: '1px solid #C9A84C22' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#C9A84C22' }}>
                  <Icon size={28} style={{ color: '#C9A84C' }} />
                </div>
                <h3 className="font-bold text-lg text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Have a Classic to Sell?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">List your vintage vehicle or put it up for auction on the most dedicated classic car platform.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/sell" className="px-8 py-3 rounded-lg font-semibold transition-all hover:opacity-90" style={{ background: '#C9A84C', color: '#0F0F1A' }}>List for Sale</Link>
          <Link to="/auction/create" className="px-8 py-3 rounded-lg font-semibold border transition-all hover:bg-white/5" style={{ borderColor: '#C9A84C', color: '#C9A84C' }}>Create Auction</Link>
        </div>
      </section>
    </div>
  );
}
