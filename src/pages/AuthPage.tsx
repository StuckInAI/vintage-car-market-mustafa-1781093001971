import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import VCCPLogo from '@/components/common/VCCPLogo';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'seller' | 'bidder' | 'both'>('both');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-bold text-white mb-2">Already Signed In</h2>
        <p className="text-gray-400 mb-6">You are already signed in to your account.</p>
        <Link to="/" className="px-6 py-3 rounded-lg font-semibold" style={{ background: '#C9A84C', color: '#0F0F1A' }}>Go Home</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const result = login(email, password);
        if (result.success) {
          navigate('/');
        } else {
          setError(result.error ?? 'Login failed');
        }
      } else {
        if (!name.trim()) { setError('Name is required'); setLoading(false); return; }
        if (password.length < 6) { setError('Password must be at least 6 characters'); setLoading(false); return; }
        const result = register(name, email, password, role);
        if (result.success) {
          navigate('/');
        } else {
          setError(result.error ?? 'Registration failed');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass = 'w-full rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500';
  const inputStyle = { background: '#0F0F1A', border: '1px solid #C9A84C44', color: 'white' };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <VCCPLogo size={60} />
          </div>
          <h1 className="text-3xl font-bold tracking-widest" style={{ color: '#C9A84C', fontFamily: 'Georgia, serif' }}>VCCP</h1>
          <p className="text-gray-400 text-sm mt-1">Vintage Car Collector Portal</p>
        </div>

        <div className="rounded-xl p-8" style={{ background: '#1A1A2E', border: '1px solid #C9A84C33' }}>
          {/* Mode Toggle */}
          <div className="flex rounded-lg overflow-hidden mb-6" style={{ background: '#0F0F1A' }}>
            <button
              onClick={() => { setMode('login'); setError(''); }}
              className="flex-1 py-2.5 text-sm font-semibold transition-all"
              style={mode === 'login' ? { background: '#C9A84C', color: '#0F0F1A' } : { color: '#C9A84C88' }}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('register'); setError(''); }}
              className="flex-1 py-2.5 text-sm font-semibold transition-all"
              style={mode === 'register' ? { background: '#C9A84C', color: '#0F0F1A' } : { color: '#C9A84C88' }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className={`${inputClass} pl-10`}
                  style={inputStyle}
                  required
                />
              </div>
            )}

            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={`${inputClass} pl-10`}
                style={inputStyle}
                required
              />
            </div>

            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={`${inputClass} pl-10 pr-10`}
                style={inputStyle}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">I want to...</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['bidder', 'seller', 'both'] as const).map(r => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className="py-2 px-3 rounded-lg text-xs font-semibold capitalize transition-all"
                      style={role === r
                        ? { background: '#C9A84C', color: '#0F0F1A' }
                        : { background: '#252540', color: '#C9A84C88', border: '1px solid #C9A84C33' }
                      }
                    >
                      {r === 'both' ? 'Buy & Sell' : r === 'bidder' ? 'Buy / Bid' : 'Sell'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-lg text-sm text-red-400" style={{ background: '#ff000022', border: '1px solid #ff000044' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background: '#C9A84C', color: '#0F0F1A' }}
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-4 p-3 rounded-lg text-xs text-gray-400" style={{ background: '#252540' }}>
              <div className="font-semibold text-gray-300 mb-1">Demo: Register a new account to get started</div>
              Accounts are stored locally in your browser.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
