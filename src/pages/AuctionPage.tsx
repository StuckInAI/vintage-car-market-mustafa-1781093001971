import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuctions } from '@/hooks/useAuctions';
import AuctionCard from '@/components/common/AuctionCard';
import { Gavel, Plus, Clock, CheckCircle } from 'lucide-react';

export default function AuctionPage() {
  const { auctions } = useAuctions();
  const [tab, setTab] = useState<'live' | 'upcoming' | 'ended'>('live');

  const liveAuctions = auctions.filter(a => a.status === 'live');
  const upcomingAuctions = auctions.filter(a => a.status === 'upcoming');
  const endedAuctions = auctions.filter(a => a.status === 'ended');

  const displayed =
    tab === 'live' ? liveAuctions :
    tab === 'upcoming' ? upcomingAuctions :
    endedAuctions;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>Auctions</h1>
          <p className="text-gray-400">Bid on exceptional vintage vehicles in real-time</p>
        </div>
        <Link
          to="/auction/create"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
          style={{ background: '#C9A84C', color: '#0F0F1A' }}
        >
          <Plus size={16} /> Create Auction
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {([
          { key: 'live', label: 'Live', count: liveAuctions.length, icon: <span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> },
          { key: 'upcoming', label: 'Upcoming', count: upcomingAuctions.length, icon: <Clock size={14} /> },
          { key: 'ended', label: 'Ended', count: endedAuctions.length, icon: <CheckCircle size={14} /> },
        ] as const).map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={tab === t.key
              ? { background: '#C9A84C', color: '#0F0F1A' }
              : { background: '#1A1A2E', color: '#C9A84C88', border: '1px solid #C9A84C33' }
            }
          >
            {t.icon} {t.label} ({t.count})
          </button>
        ))}
      </div>

      {displayed.length === 0 ? (
        <div className="text-center py-20">
          <Gavel size={48} className="mx-auto mb-4 opacity-30" style={{ color: '#C9A84C' }} />
          <p className="text-gray-400 text-lg">No {tab} auctions</p>
          {tab === 'live' && (
            <Link
              to="/auction/create"
              className="mt-4 inline-block px-6 py-2 rounded-lg text-sm font-medium"
              style={{ background: '#C9A84C', color: '#0F0F1A' }}
            >
              Create an Auction
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map(a => <AuctionCard key={a.id} auction={a} />)}
        </div>
      )}
    </div>
  );
}
