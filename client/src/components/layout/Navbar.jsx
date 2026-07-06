import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Heart, Package, LogOut, Shield, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  // Scroll detection for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const categories = ['Electronics', 'Fashion', 'Home & Living', 'Sports & Outdoors', 'Books', 'Beauty & Personal Care'];
  const currentCategory = new URLSearchParams(location.search).get('category');
  const isAllProducts = location.pathname === '/products' && !currentCategory;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-2' 
        : 'bg-white/95 backdrop-blur-sm border-b border-gray-100 py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md shadow-primary-500/30 group-hover:shadow-lg group-hover:shadow-primary-500/50 group-hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="text-white font-display font-bold text-xl relative z-10">S</span>
            </div>
            <span className="text-2xl font-display font-bold text-slate-900 tracking-tight hidden sm:block">
              Store<span className="text-primary-600">Hub</span>
            </span>
          </Link>

          {/* Search Bar — Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-8 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-xl opacity-0 group-focus-within:opacity-20 blur-md transition-opacity duration-300"></div>
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-primary-500 transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search premium products..."
                className="w-full pl-11 pr-4 py-2.5 bg-gray-100/80 border border-transparent rounded-xl text-sm focus:bg-white focus:border-primary-300 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all duration-300 placeholder:text-gray-400"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Wishlist */}
            {isAuthenticated && (
              <Link
                to="/dashboard/wishlist"
                className="relative p-2.5 text-slate-600 hover:text-primary-600 hover:bg-primary-50/80 rounded-xl transition-all duration-200 active:scale-95 group"
                title="Wishlist"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            )}

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2.5 text-slate-600 hover:text-primary-600 hover:bg-primary-50/80 rounded-xl transition-all duration-200 active:scale-95 group"
              title="Cart"
            >
              <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-soft shadow-sm shadow-red-500/40 border-2 border-white">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* User Area */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pl-3 text-slate-700 hover:bg-gray-100/80 rounded-xl transition-all duration-200 active:scale-95 border border-transparent hover:border-gray-200/50"
                >
                  <span className="text-sm font-medium hidden lg:block max-w-[100px] truncate">
                    {user?.name}
                  </span>
                  <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-sm shadow-primary-500/20 relative">
                    <span className="text-white text-sm font-bold font-display">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${userDropdownOpen ? 'rotate-180 text-primary-500' : ''}`} />
                </button>

                {/* Dropdown */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 py-2 animate-fade-in-down z-50 origin-top-right">
                    <div className="px-5 py-4 border-b border-gray-100/80 bg-gray-50/50 mx-2 rounded-xl mb-2">
                      <p className="text-sm font-bold text-slate-900 font-display truncate">{user?.name}</p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{user?.email}</p>
                    </div>
                    
                    <div className="px-2 space-y-1">
                      <Link
                        to="/dashboard/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors group"
                      >
                        <User className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" /> My Profile
                      </Link>
                      <Link
                        to="/dashboard/orders"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors group"
                      >
                        <Package className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" /> My Orders
                      </Link>
                      <Link
                        to="/dashboard/wishlist"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors group"
                      >
                        <Heart className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" /> Wishlist
                      </Link>
                    </div>
                    
                    {isAdmin && (
                      <div className="px-2 mt-1">
                        <Link
                          to="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-indigo-700 bg-indigo-50/50 hover:bg-indigo-100 rounded-xl transition-colors group border border-indigo-100/50"
                        >
                          <Shield className="w-4 h-4 text-indigo-500 group-hover:scale-110 transition-transform" /> Admin Panel
                        </Link>
                      </div>
                    )}
                    
                    <div className="px-2 mt-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors group"
                      >
                        <LogOut className="w-4 h-4 text-red-400 group-hover:text-red-500 transition-colors" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors px-3 py-2 hidden sm:block">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary text-sm !py-2.5 !px-5 hidden sm:block">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-gray-100 rounded-xl transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Bar — Desktop (Hidden when scrolled for cleaner look) */}
      <div className={`hidden md:block transition-all duration-300 origin-top ${isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-12 opacity-100 border-t border-gray-100/80 bg-gray-50/30'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center gap-8 h-full text-sm font-medium">
            <Link 
              to="/products" 
              className={`relative h-full flex items-center transition-colors ${isAllProducts ? 'text-primary-600' : 'text-slate-600 hover:text-primary-600'} group`}
            >
              All Products
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 transform origin-left transition-transform duration-300 ${isAllProducts ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
            </Link>
            
            {categories.map(cat => {
              const isActive = currentCategory === cat;
              return (
                <Link 
                  key={cat}
                  to={`/products?category=${encodeURIComponent(cat)}`} 
                  className={`relative h-full flex items-center transition-colors ${isActive ? 'text-primary-600' : 'text-slate-500 hover:text-primary-600'} group`}
                >
                  {cat}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 transform origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full h-[calc(100vh-60px)] bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-y-auto z-40 animate-fade-in">
          <div className="p-4 space-y-6">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-100 border border-transparent rounded-xl text-base focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                />
              </div>
            </form>
            
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">Categories</h3>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/products"
                  className={`p-3 rounded-xl text-sm font-medium transition-colors ${isAllProducts ? 'bg-primary-50 text-primary-700' : 'bg-gray-50 text-slate-700 hover:bg-gray-100'}`}
                >
                  All Products
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className={`p-3 rounded-xl text-sm font-medium transition-colors ${currentCategory === cat ? 'bg-primary-50 text-primary-700' : 'bg-gray-50 text-slate-700 hover:bg-gray-100'}`}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
            
            {!isAuthenticated && (
              <div className="pt-6 border-t border-gray-100 space-y-3">
                <Link to="/register" className="btn-primary w-full flex justify-center text-base py-3.5">
                  Sign Up
                </Link>
                <Link to="/login" className="btn-outline w-full flex justify-center text-base py-3.5">
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
