import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAuctions } from '@/hooks/useAuctions';
import { useListings } from '@/hooks/useListings';
import { generateId } from '@/lib/storage';
import { AuctionListing } from '@/types';
import { ArrowLeft, Gavel } from 'lucide-react';

export default function CreateAuctionPage() {
  const { isAuthenticated, user } = useAuth();
  const { addAuction } = useAuctions();
  const { listings } = useListings();
  const navigate = useNavigate();

  const [selectedCarId, setSelectedCarId] = useState('');
  const [startingBid, setStartingBid] = useState('');
  const [reservePrice, setReservePrice] = useState('');
  const [durationHours, setDurationHours] = useState('24');
  const [error, setError] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <Gavel size={48} className="mx-auto mb-4 opacity-30" style={{ color: '#C9A84C' }} />
        <h2 className="text-2xl font-bold text-white mb-2">Sign In Required</h2>
        <p className="text-gray-400 mb-6">You must be signed in to create an auction.</p>
        <Link to="/auth" className="px-6 py-3 rounded-lg font-semibold" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Sign In</Link>
      </div>
    );
  }

  const myListings = listings.filter(l => l.userId === user?.id || l.status === 'active');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedCarId) { setError('Please select a vehicle'); return; }
    const startBid = parseInt(startingBid);
    const reserve = parseInt(reservePrice);
    const duration = parseInt(durationHours);

    if (isNaN(startBid) || startBid <= 0) { setError('Please enter a valid starting bid'); return; }
    if (isNaN(reserve) || reserve < startBid) { setError('Reserve price must be >= starting bid'); return; }
    if (isNaN(duration) || duration < 1) { setError('Please enter a valid duration'); return; }

    const car = listings.find(l => l.id === selectedCarId);
    if (!car) { setError('Selected car not found'); return; }

    const now = new Date();
    const auction: AuctionListing = {
      id: generateId(),
      carId: car.id,
      car,
      reservePrice: reserve,
      startingBid: startBid,
      currentBid: 0,
      highestBidderId: '',
      highestBidderName: '',
      auctionDurationHours: duration,
      startTime: now.toISOString(),
      endTime: new Date(now.getTime() + duration * 60 * 60 * 1000).toISOString(),
      status: 'live',
      bids: [],
      sellerId: user!.id,
      sellerName: user!.name,
    };

    addAuction(auction);
    navigate('/auction');
  };

  const inputClass = 'w-full rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500';
  const inputStyle = { background: '#0F0F1A', border: '1px solid #C9A84C44', color: 'white' };
  const labelClass = 'block text-sm font-semibold mb-1 text-gray-300';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/auction" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to Auctions
      </Link>

      <div className="p-8 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
        <div className="flex items-center gap-3 mb-6">
          <Gavel size={28} style={{ color: '#C9A84C' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Create Auction</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={labelClass}>Select Vehicle *</label>
            <select
              className={inputClass}
              style={inputStyle}
              value={selectedCarId}
              onChange={e => setSelectedCarId(e.target.value)}
            >
              <option value="">Choose a vehicle...</option>
              {myListings.map(car => (
                <option key={car.id} value={car.id}>{car.title}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Starting Bid ($) *</label>
              <input
                type="number"
                className={inputClass}
                style={inputStyle}
                placeholder="e.g. 10000"
                value={startingBid}
                onChange={e => setStartingBid(e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Reserve Price ($) *</label>
              <input
                type="number"
                className={inputClass}
                style={inputStyle}
                placeholder="e.g. 15000"
                value={reservePrice}
                onChange={e => setReservePrice(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Duration (hours) *</label>
            <select
              className={inputClass}
              style={inputStyle}
              value={durationHours}
              onChange={e => setDurationHours(e.target.value)}
            >
              {[1, 2, 6, 12, 24, 48, 72, 168].map(h => (
                <option key={h} value={h}>{h} hour{h !== 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="p-3 rounded-lg text-sm text-red-400" style={{ background: '#ff000022', border: '1px solid #ff000044' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold transition-all hover:opacity-90 flex items-center justify-center gap-2"
            style={{ background: '#C9A84C', color: '#0F0F1A' }}
          >
            <Gavel size={18} /> Launch Auction
          </button>
        </form>
      </div>
    </div>
  );
}
