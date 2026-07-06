import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Lock, ShieldCheck, Check } from 'lucide-react';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    
    const updates = { name, email };
    if (password) updates.password = password;
    
    try {
      await updateProfile(updates);
      setPassword(''); 
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
          <User className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Personal Information</h2>
          <p className="text-sm text-slate-500">Update your profile details and settings</p>
        </div>
      </div>
      
      {/* Profile Header Card */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-2xl p-6 md:p-8 mb-10 text-white relative overflow-hidden shadow-lg shadow-indigo-900/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[40px] -mr-20 -mt-20"></div>
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border-2 border-white/20 flex items-center justify-center text-4xl font-display font-bold shadow-xl">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="text-center sm:text-left pt-2">
            <h3 className="text-2xl font-display font-bold">{user?.name}</h3>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-primary-200 mt-1 mb-3">
              <Mail className="w-4 h-4" /> {user?.email}
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Verified Member
            </div>
          </div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
        
        <div className="space-y-5">
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Basic Details</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-600">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field pl-11 bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-600">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-11 bg-gray-50 border-gray-200"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-6 border-t border-gray-100 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Security</h4>
              <p className="text-xs text-slate-500 mt-0.5">Leave blank if you don't want to change</p>
            </div>
          </div>

          <div className="max-w-md">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">New Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-600">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-11 bg-gray-50 border-gray-200"
                placeholder="••••••••"
              />
            </div>
          </div>
        </div>

        <div className="pt-8 flex items-center gap-4">
          <button 
            type="submit" 
            disabled={loading}
            className={`btn-primary flex items-center gap-2 transition-all duration-300 ${success ? '!bg-emerald-500 !shadow-emerald-500/30' : ''}`}
          >
            {loading ? 'Saving Changes...' : success ? <><Check className="w-5 h-5" /> Saved Successfully</> : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfilePage;