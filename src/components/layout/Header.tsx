import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import VCCPLogo from '@/components/common/VCCPLogo';
import clsx from 'clsx';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/listings', label: 'Browse Cars' },
    { to: '/sell', label: 'Sell Your Car' },
    { to: '/auction', label: 'Auctions' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50" style={{ background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 100%)', borderBottom: '1px solid #C9A84C44' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <VCCPLogo size={40} />
            <div>
              <div className="text-xl font-bold tracking-widest" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>VCCP</div>
              <div className="text-xs tracking-wider" style={{ color: '#C9A84C88' }}>VINTAGE CAR COLLECTOR PORTAL</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'px-4 py-2 rounded text-sm font-medium transition-all duration-200',
                  isActive(link.to)
                    ? 'text-vccp-gold bg-white/5'
                    : 'text-gray-300 hover:text-vccp-gold hover:bg-white/5'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded text-sm font-medium text-gray-300 hover:text-vccp-gold hover:bg-white/5 transition-all"
                >
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#C9A84C', color: '#0F0F1A' }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.name}</span>
                  <ChevronDown size={14} />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-48 rounded-lg shadow-xl z-50" style={{ background: '#1A1A2E', border: '1px solid #C9A84C44' }}>
                    <div className="p-3 border-b" style={{ borderColor: '#C9A84C22' }}>
                      <div className="text-xs text-gray-400">Signed in as</div>
                      <div className="text-sm font-medium text-white truncate">{user.email}</div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-red-400 hover:bg-white/5 transition-all"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth"
                className="flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-all"
                style={{ background: '#C9A84C', color: '#0F0F1A' }}
              >
                <User size={14} />
                Sign In
              </Link>
            )}
          </div>

          <button
            className="md:hidden text-gray-300 hover:text-vccp-gold"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  'block px-4 py-2 rounded text-sm font-medium mb-1 transition-all',
                  isActive(link.to) ? 'text-vccp-gold bg-white/5' : 'text-gray-300 hover:text-vccp-gold'
                )}
              >
                {link.label}
              </Link>
            ))}
            {!isAuthenticated && (
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 mt-2 rounded text-sm font-medium text-center"
                style={{ background: '#C9A84C', color: '#0F0F1A' }}
              >
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
