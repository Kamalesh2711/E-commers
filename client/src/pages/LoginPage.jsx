import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const redirect = new URLSearchParams(location.search).get('redirect') || '/dashboard/profile';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const success = await login(email, password);
      if (success) {
        navigate(redirect);
      }
    } catch (error) {
      toast.error('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl shadow-gray-200/50 overflow-hidden flex flex-col md:flex-row min-h-[600px] border border-gray-100">
        
        {/* Left Side - Brand & Visual (Hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 relative p-12 flex-col justify-between overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-slate-900 to-indigo-900/50 z-0"></div>
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-primary-600/30 blur-[100px] animate-blob"></div>
          <div className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-indigo-600/30 blur-[100px] animate-blob animation-delay-2000"></div>
          
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2 mb-16 group w-fit">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <span className="text-white font-display font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                Store<span className="text-primary-500">Hub</span>
              </span>
            </Link>
            
            <div>
              <h2 className="text-4xl font-display font-bold text-white mb-6 leading-tight">
                Welcome back to <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400">Premium Shopping</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-sm leading-relaxed">
                Discover the finest products tailored just for you. Sign in to access your wishlist, orders, and exclusive offers.
              </p>
            </div>
          </div>
          
          <div className="relative z-10 flex items-center gap-4 text-slate-400 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-fit">
            <Shield className="w-8 h-8 text-emerald-400" />
            <div className="text-sm">
              <div className="text-white font-semibold">Secure Login</div>
              <div>Your data is protected</div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <Link to="/" className="md:hidden flex items-center gap-2 mb-10 w-fit mx-auto">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-display font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-display font-bold text-slate-900 tracking-tight">
              Store<span className="text-primary-600">Hub</span>
            </span>
          </Link>

          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-3">Sign In</h1>
            <p className="text-slate-500">Don't have an account? <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700 underline underline-offset-4 decoration-2">Create one</Link></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Floating Label Input for Email */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-600 transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-12 pr-4 pt-6 pb-2 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all peer text-slate-900 font-medium"
                placeholder=" "
              />
              <label 
                htmlFor="email" 
                className="absolute left-12 top-4 text-slate-500 text-sm font-medium transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-primary-600 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-2"
              >
                Email Address
              </label>
            </div>

            {/* Floating Label Input for Password */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-600 transition-colors">
                <Lock className="h-5 w-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-12 pr-12 pt-6 pb-2 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all peer text-slate-900 font-medium"
                placeholder=" "
              />
              <label 
                htmlFor="password" 
                className="absolute left-12 top-4 text-slate-500 text-sm font-medium transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-primary-600 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-2"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-semibold text-primary-600 hover:text-primary-700">
                  Forgot password?
                </a>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-glow w-full flex justify-center items-center gap-2 !py-4 text-lg mt-4"
            >
              {loading ? 'Signing in...' : 'Sign in to your account'} <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          
          {/* Mock Social Logins for visual appeal */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-slate-500 font-medium">Or continue with</span>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center px-4 py-2.5 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-gray-50 transition-colors">
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
                Google
              </button>
              <button className="flex items-center justify-center px-4 py-2.5 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-gray-50 transition-colors">
                <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd"/></svg>
                GitHub
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;