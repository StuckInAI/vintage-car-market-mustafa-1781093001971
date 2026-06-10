import { Link } from 'react-router-dom';
import VCCPLogo from '@/components/common/VCCPLogo';

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A14', borderTop: '1px solid #C9A84C33' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <VCCPLogo size={48} />
              <div>
                <div className="text-2xl font-bold tracking-widest" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>VCCP</div>
                <div className="text-xs tracking-wider" style={{ color: '#C9A84C88' }}>VINTAGE CAR COLLECTOR PORTAL</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              The premier marketplace for vintage and classic automobile enthusiasts. Buy, sell, and auction exceptional vehicles from the golden era of motoring.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4 tracking-wider" style={{ color: '#C9A84C' }}>MARKETPLACE</h4>
            <ul className="space-y-2">
              {[['Browse Cars', '/listings'], ['Sell Your Car', '/sell'], ['Auctions', '/auction']].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-white text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4 tracking-wider" style={{ color: '#C9A84C' }}>ACCOUNT</h4>
            <ul className="space-y-2">
              {[['Sign In', '/auth'], ['Register', '/auth'], ['Create Auction', '/auction/create']].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-gray-400 hover:text-white text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid #C9A84C22' }}>
          <p className="text-gray-500 text-xs">&copy; {new Date().getFullYear()} VCCP — Vintage Car Collector Portal. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Where Classic Cars Find New Homes</p>
        </div>
      </div>
    </footer>
  );
}
