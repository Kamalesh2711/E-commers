import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { User, Package, MapPin, Heart, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'My Profile', path: '/dashboard/profile', icon: User, desc: 'Manage your personal info' },
    { name: 'My Orders', path: '/dashboard/orders', icon: Package, desc: 'Track, return, or buy things again' },
    { name: 'Saved Addresses', path: '/dashboard/addresses', icon: MapPin, desc: 'Manage shipping addresses' },
    { name: 'Wishlist', path: '/dashboard/wishlist', icon: Heart, desc: 'Your saved favorite items' },
  ];

  return (
    <div className="bg-gray-50/50 min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb for dashboard */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8 hidden md:flex">
          <span className="hover:text-primary-600 cursor-pointer" onClick={() => navigate('/')}>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 font-medium">My Account</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 lg:sticky lg:top-24 overflow-hidden relative">
              {/* Decorative blur */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full blur-[50px] -mr-10 -mt-10 opacity-60"></div>
              
              {/* User Info */}
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="relative">
                  <div className="w-16 h-16 gradient-hero rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-900/20">
                    <span className="text-white text-2xl font-display font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 text-lg leading-tight truncate w-[140px]">{user?.name}</h3>
                  <p className="text-sm text-slate-500 truncate w-[140px]">{user?.email}</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-1 relative z-10">
                {navItems.map((item) => {
                  const isActive = location.pathname.includes(item.path);
                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 group ${
                        isActive 
                          ? 'bg-primary-50 text-primary-700 shadow-sm border border-primary-100' 
                          : 'text-slate-600 hover:bg-gray-50 border border-transparent'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive ? 'bg-white text-primary-600 shadow-sm' : 'bg-gray-100 text-slate-500 group-hover:bg-white group-hover:text-primary-500'
                      }`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className={`font-semibold ${isActive ? 'text-primary-700' : 'text-slate-700 group-hover:text-primary-600'}`}>
                          {item.name}
                        </div>
                        <div className={`text-xs ${isActive ? 'text-primary-600/80' : 'text-slate-400'}`}>
                          {item.desc}
                        </div>
                      </div>
                    </NavLink>
                  )
                })}
              </nav>

              <div className="mt-8 pt-6 border-t border-gray-100 relative z-10">
                <button 
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-red-600 font-semibold hover:bg-red-50 hover:text-red-700 rounded-xl w-full transition-all border border-transparent hover:border-red-100"
                >
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-fade-in-up min-h-[500px]">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;