import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuctions } from '@/hooks/useAuctions';
import { useAuth } from '@/hooks/useAuth';
import { useCountdown } from '@/hooks/useCountdown';
import { useState } from 'react';
import { ArrowLeft, Clock, Gavel, TrendingUp, User, Shield } from 'lucide-react';

export default function AuctionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { auctions, placeBid } = useAuctions();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [bidAmount, setBidAmount] = useState('');
  const [bidError, setBidError] = useState('');
  const [bidSuccess, setBidSuccess] = useState('');

  const auction = auctions.find(a => a.id === id);

  const { hours, minutes, seconds, expired } = useCountdown(auction?.endTime ?? new Date(Date.now() + 60000).toISOString());

  if (!auction) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-gray-400 text-xl">Auction not found</p>
        <Link to="/auction" className="mt-4 inline-block px-6 py-2 rounded-lg text-sm font-medium" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Back to Auctions</Link>
      </div>
    );
  }

  const img = auction.car.images?.[0] ?? 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80';
  const isLive = auction.status === 'live' && !expired;
  const reserveMet = auction.currentBid >= auction.reservePrice;
  const minBid = auction.currentBid > 0 ? auction.currentBid + 100 : auction.startingBid;

  const handleBid = () => {
    setBidError('');
    setBidSuccess('');
    if (!isAuthenticated || !user) {
      navigate('/auth');
      return;
    }
    const amount = parseInt(bidAmount);
    if (isNaN(amount) || amount <= 0) {
      setBidError('Please enter a valid bid amount');
      return;
    }
    const result = placeBid(auction.id, amount, user.id, user.name);
    if (result.success) {
      setBidSuccess(`Bid of $${amount.toLocaleString()} placed successfully!`);
      setBidAmount('');
    } else {
      setBidError(result.error ?? 'Failed to place bid');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/auction" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to Auctions
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2">
          <div className="rounded-xl overflow-hidden mb-6" style={{ border: '1px solid #C9A84C33' }}>
            <img src={img} alt={auction.car.title} className="w-full h-80 object-cover" />
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span className={`px-3 py-1 rounded text-sm font-bold ${
                isLive ? 'bg-red-600' : auction.status === 'ended' ? 'bg-gray-600' : 'bg-blue-600'
              } text-white`}>
                {isLive ? '🔴 LIVE' : auction.status === 'ended' ? 'ENDED' : 'UPCOMING'}
              </span>
              {reserveMet && <span className="px-3 py-1 rounded text-sm font-semibold bg-green-600 text-white">Reserve Met</span>}
            </div>
            <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>{auction.car.title}</h1>
            <p className="text-gray-400">{auction.car.location}</p>
          </div>

          {/* Bid History */}
          <div className="p-6 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C22' }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: '#C9A84C' }}>Bid History ({auction.bids.length})</h2>
            {auction.bids.length === 0 ? (
              <p className="text-gray-500 text-sm">No bids yet. Be the first to bid!</p>
            ) : (
              <div className="space-y-3">
                {[...auction.bids].reverse().map((bid, i) => (
                  <div key={bid.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: '#252540' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#C9A84C22', color: '#C9A84C' }}>
                        {bid.bidderName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{bid.bidderName}</div>
                        <div className="text-xs text-gray-500">{new Date(bid.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold" style={{ color: i === 0 ? '#C9A84C' : 'white' }}>${bid.amount.toLocaleString()}</div>
                      {i === 0 && <div className="text-xs text-green-400">Highest</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Current Bid */}
          <div className="p-5 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
            <div className="text-sm text-gray-400 flex items-center gap-1 mb-1"><TrendingUp size={14} /> Current Bid</div>
            <div className="text-4xl font-bold mb-1" style={{ color: '#C9A84C' }}>${auction.currentBid.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mb-4">
              Reserve: {reserveMet ? <span className="text-green-400">Met ✓</span> : <span className="text-yellow-400">Not Met</span>}
            </div>

            {isLive && (
              <div className="p-3 rounded-lg mb-4 text-center" style={{ background: '#0F0F1A', border: '1px solid #C9A84C22' }}>
                <div className="text-xs text-gray-400 flex items-center justify-center gap-1 mb-1"><Clock size={12} /> Time Remaining</div>
                <div className="text-2xl font-mono font-bold" style={{ color: '#C9A84C' }}>
                  {String(hours).padStart(2,'0')}:{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}
                </div>
              </div>
            )}

            {isLive && (
              <div>
                <div className="text-xs text-gray-400 mb-2">Minimum bid: <span style={{ color: '#C9A84C' }}>${minBid.toLocaleString()}</span></div>
                <div className="flex gap-2 mb-3">
                  <input
                    type="number"
                    placeholder={`Min $${minBid.toLocaleString()}`}
                    value={bidAmount}
                    onChange={e => setBidAmount(e.target.value)}
                    className="flex-1 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1"
                    style={{ background: '#0F0F1A', border: '1px solid #C9A84C44' }}
                  />
                </div>
                {bidError && <div className="text-red-400 text-xs mb-2">{bidError}</div>}
                {bidSuccess && <div className="text-green-400 text-xs mb-2">{bidSuccess}</div>}
                <button
                  onClick={handleBid}
                  className="w-full py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90 flex items-center justify-center gap-2"
                  style={{ background: '#C9A84C', color: '#0F0F1A' }}
                >
                  <Gavel size={16} />
                  {isAuthenticated ? 'Place Bid' : 'Sign In to Bid'}
                </button>
              </div>
            )}

            {auction.status === 'ended' && (
              <div className="text-center p-3 rounded-lg" style={{ background: '#252540' }}>
                <div className="text-sm text-gray-400 mb-1">Auction Ended</div>
                {auction.highestBidderName && (
                  <div className="text-sm font-semibold text-white">Winner: {auction.highestBidderName}</div>
                )}
              </div>
            )}
          </div>

          {/* Auction Info */}
          <div className="p-5 rounded-xl" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
            <h3 className="font-bold mb-3" style={{ color: '#C9A84C' }}>Auction Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Starting Bid</span>
                <span className="text-white">${auction.startingBid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Bids</span>
                <span className="text-white">{auction.bids.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Seller</span>
                <span className="text-white">{auction.sellerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Ends</span>
                <span className="text-white">{new Date(auction.endTime).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl flex items-start gap-3" style={{ background: '#1A1A2E', border: '1px solid #C9A84C22' }}>
            <Shield size={16} style={{ color: '#C9A84C' }} className="mt-0.5 flex-shrink-0" />
            <p className="text-xs text-gray-400">All auctions are monitored for fair bidding. Reserve prices protect sellers.</p>
          </div>

          {!isAuthenticated && (
            <div className="p-4 rounded-xl text-center" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
              <User size={24} className="mx-auto mb-2" style={{ color: '#C9A84C' }} />
              <p className="text-sm text-gray-400 mb-3">Sign in to place bids</p>
              <Link to="/auth" className="block w-full py-2 rounded-lg text-sm font-semibold text-center" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Sign In</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
