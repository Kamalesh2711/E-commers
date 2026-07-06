import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  // Password strength calculation
  const calculateStrength = (pass) => {
    let strength = 0;
    if (pass.length > 5) strength += 25;
    if (pass.length > 7) strength += 25;
    if (pass.match(/[a-z]/) && pass.match(/[A-Z]/)) strength += 25;
    if (pass.match(/\d/)) strength += 25;
    return strength;
  };
  
  const strength = calculateStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }
    
    setLoading(true);
    try {
      const success = await register(name, email, password);
      if (success) {
        navigate('/dashboard/profile');
      }
    } catch (error) {
      toast.error('Registration failed. Email might already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl shadow-gray-200/50 overflow-hidden flex flex-col md:flex-row-reverse min-h-[650px] border border-gray-100">
        
        {/* Right Side - Brand & Visual (Hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 relative p-12 flex-col justify-between overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-gradient-to-bl from-primary-900/50 via-slate-900 to-indigo-900/50 z-0"></div>
          <div className="absolute top-[10%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary-600/30 blur-[100px] animate-blob"></div>
          <div className="absolute bottom-[10%] -left-[10%] w-[70%] h-[70%] rounded-full bg-indigo-600/30 blur-[100px] animate-blob animation-delay-4000"></div>
          
          <div className="relative z-10 flex flex-col items-end text-right">
            <Link to="/" className="flex items-center gap-2 mb-16 group w-fit">
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                Store<span className="text-primary-500">Hub</span>
              </span>
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <span className="text-white font-display font-bold text-xl">S</span>
              </div>
            </Link>
            
            <div>
              <h2 className="text-4xl font-display font-bold text-white mb-6 leading-tight">
                Join the <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary-400 to-indigo-400">Premium Club</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-sm ml-auto leading-relaxed">
                Create an account to unlock exclusive features, save your favorite items, and experience seamless checkout.
              </p>
            </div>
          </div>
          
          <div className="relative z-10 flex items-center gap-4 text-slate-400 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-fit self-end">
            <div className="text-sm text-right">
              <div className="text-white font-semibold">Fast Registration</div>
              <div>Takes less than a minute</div>
            </div>
            <ShieldCheck className="w-8 h-8 text-primary-400" />
          </div>
        </div>

        {/* Left Side - Form */}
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
            <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-3">Create Account</h1>
            <p className="text-slate-500">Already have an account? <Link to="/login" className="text-primary-600 font-semibold hover:text-primary-700 underline underline-offset-4 decoration-2">Sign in here</Link></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Floating Label Input for Name */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-600 transition-colors">
                <User className="h-5 w-5" />
              </div>
              <input
                type="text"
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full pl-12 pr-4 pt-6 pb-2 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all peer text-slate-900 font-medium"
                placeholder=" "
              />
              <label 
                htmlFor="name" 
                className="absolute left-12 top-4 text-slate-500 text-sm font-medium transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-primary-600 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-2"
              >
                Full Name
              </label>
            </div>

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
            
            {/* Password Strength Indicator */}
            {password.length > 0 && (
              <div className="px-2 mt-[-10px] animate-fade-in-up">
                <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden flex">
                  <div 
                    className={`h-full transition-all duration-300 ${
                      strength < 50 ? 'bg-red-500' : strength < 100 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} 
                    style={{ width: `${strength}%` }}
                  ></div>
                </div>
                <div className="text-xs text-right mt-1 font-medium text-slate-500">
                  {strength < 50 ? 'Weak' : strength < 100 ? 'Good' : 'Strong'}
                </div>
              </div>
            )}

            <div className="flex items-start mt-2">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer mt-0.5"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="text-slate-600 cursor-pointer">
                  I agree to the <a href="#" className="text-primary-600 hover:underline">Terms of Service</a> and <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-glow w-full flex justify-center items-center gap-2 !py-4 text-lg mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account'} <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;