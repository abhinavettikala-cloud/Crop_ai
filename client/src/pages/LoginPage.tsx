import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sprout, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { signIn, isDevMode } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      setLoading(true);
      setError(null);
      await signIn(email);
      if (isDevMode) {
        navigate('/dashboard');
      } else {
        setSubmitted(true);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 mx-auto flex items-center justify-center shadow-lg shadow-emerald-600/30">
            <Sprout className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Sign in to AgriMind AI</h1>
          <p className="text-xs text-slate-400">Access your registered farms and historical advisories</p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-6">
          {submitted ? (
            <div className="text-center space-y-3 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
              <h3 className="font-bold text-sm text-emerald-200">Magic Link Dispatched</h3>
              <p className="text-xs text-slate-300 leading-snug">
                Check <span className="font-mono text-emerald-400">{email}</span> for your login authorization link.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400">
                  {error}
                </div>
              )}

              <Input
                label="Email Address"
                type="email"
                placeholder="farmer@agri-enterprise.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="w-4 h-4" />}
                required
              />

              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={loading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                {isDevMode ? 'Enter Demo Workspace' : 'Send Magic Link'}
              </Button>
            </form>
          )}

          <div className="text-center text-xs text-slate-400">
            Need a new farm account?{' '}
            <Link to="/register" className="font-semibold text-emerald-400 hover:underline">
              Register here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
