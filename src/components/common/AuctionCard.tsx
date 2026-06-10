import { Link } from 'react-router-dom';
import { Clock, TrendingUp, Gavel } from 'lucide-react';
import { AuctionListing } from '@/types';
import { useCountdown } from '@/hooks/useCountdown';
import clsx from 'clsx';

type AuctionCardProps = { auction: AuctionListing };

export default function AuctionCard({ auction }: AuctionCardProps) {
  const { hours, minutes, seconds, expired } = useCountdown(auction.endTime);
  const img = auction.car.images && auction.car.images[0]
    ? auction.car.images[0]
    : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80';

  const isLive = auction.status === 'live' && !expired;
  const reserveMet = auction.currentBid >= auction.reservePrice;

  return (
    <Link to={`/auction/${auction.id}`} className="block group">
      <div className="rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl" style={{ background: 'linear-gradient(135deg, #1E1E35 0%, #252540 100%)', border: '1px solid #C9A84C33' }}>
        <div className="relative h-48 overflow-hidden">
          <img src={img} alt={auction.car.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0F0F1Acc 30%, transparent 70%)' }} />
          <div className="absolute top-3 left-3">
            <span className={clsx(
              'px-2 py-1 rounded text-xs font-bold flex items-center gap-1',
              isLive ? 'bg-red-600 auction-pulse' : auction.status === 'ended' ? 'bg-gray-600' : 'bg-blue-600'
            )} style={{ color: 'white' }}>
              {isLive ? '🔴 LIVE' : auction.status === 'ended' ? 'ENDED' : 'UPCOMING'}
            </span>
          </div>
          {reserveMet && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-1 rounded text-xs font-semibold bg-green-600 text-white">Reserve Met</span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 right-3">
            {isLive && (
              <div className="flex items-center gap-1 text-white text-sm font-mono">
                <Clock size={14} className="text-vccp-gold" />
                <span className="countdown-digit">{String(hours).padStart(2,'0')}:{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}</span>
              </div>
            )}
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-white text-base mb-2 truncate group-hover:text-vccp-gold transition-colors">{auction.car.title}</h3>
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-xs text-gray-400 flex items-center gap-1"><TrendingUp size={10} /> Current Bid</div>
              <div className="text-xl font-bold" style={{ color: '#C9A84C' }}>${auction.currentBid.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400 flex items-center gap-1 justify-end"><Gavel size={10} /> Bids</div>
              <div className="text-lg font-bold text-white">{auction.bids.length}</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            Reserve: {reserveMet ? <span className="text-green-400">Met ✓</span> : <span className="text-yellow-400">Not Met</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}
