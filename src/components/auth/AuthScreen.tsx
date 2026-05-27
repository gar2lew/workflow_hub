import { useState } from 'react';
import { motion } from 'framer-motion';
import { Workflow, Mail, Lock, User, ArrowLeft, Code2, Globe } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useAppStore } from '../../stores/appStore';

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const oauthLogin = useAuthStore((s) => s.oauthLogin);
  const setView = useAppStore((s) => s.setView);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (mode === 'login') {
      await login(email, password);
    } else {
      await register(name, email, password);
    }
    setLoading(false);
    setView('canvas');
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-6 relative">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <button
          onClick={() => setView('landing')}
          className="flex items-center gap-2 text-text-muted hover:text-text-secondary transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          <span className="text-sm">Back</span>
        </button>

        <div className="glass-strong rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-orange flex items-center justify-center">
              <Workflow size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">Workflow Forge</h1>
              <p className="text-xs text-text-muted">AI Automation OS</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-text-primary mb-2">
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-sm text-text-secondary mb-6">
            {mode === 'login'
              ? 'Sign in to access your workflows and agents'
              : 'Start building AI-powered automation today'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1.5">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-bg-secondary border border-border-default rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-accent-orange focus:outline-none transition-colors"
                    placeholder="Jane Doe"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg-secondary border border-border-default rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-accent-orange focus:outline-none transition-colors"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-bg-secondary border border-border-default rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-accent-orange focus:outline-none transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent-orange hover:bg-accent-orange-dim disabled:opacity-50 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border-subtle" />
            <span className="text-xs text-text-muted">or continue with</span>
            <div className="flex-1 h-px bg-border-subtle" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => { oauthLogin('github'); setView('canvas'); }}
              className="flex items-center justify-center gap-2 py-2.5 bg-bg-secondary border border-border-default rounded-lg text-sm text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-colors"
            >
              <Code2 size={16} />
              GitHub
            </button>
            <button
              onClick={() => { oauthLogin('google'); setView('canvas'); }}
              className="flex items-center justify-center gap-2 py-2.5 bg-bg-secondary border border-border-default rounded-lg text-sm text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-colors"
            >
              <Globe size={16} />
              Google
            </button>
          </div>

          <p className="text-center text-sm text-text-muted mt-6">
            {mode === 'login' ? (
              <>
                Don't have an account?{' '}
                <button onClick={() => setMode('register')} className="text-accent-orange hover:underline">
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button onClick={() => setMode('login')} className="text-accent-orange hover:underline">
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
