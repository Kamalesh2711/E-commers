import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Heart, ArrowUpRight, Code, MessageCircle, Briefcase, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 relative overflow-hidden border-t border-slate-800">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-900/20 blur-[100px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[100px]"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1vcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPg==')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Main Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-6">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary-900/50 group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-display font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                Store<span className="text-primary-500">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Your premium destination for curated collections across electronics, fashion, home, and more. Elevating your shopping experience.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Code, href: '#' },
                { icon: MessageCircle, href: '#' },
                { icon: Briefcase, href: '#' },
                { icon: Camera, href: '#' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 hover:border-primary-500 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <social.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold mb-6 text-lg">Shop Categories</h3>
            <ul className="space-y-3">
              {[
                { label: 'All Products', to: '/products' },
                { label: 'Electronics', to: '/products?category=Electronics' },
                { label: 'Fashion', to: '/products?category=Fashion' },
                { label: 'Home & Living', to: '/products?category=Home & Living' },
                { label: 'Sports', to: '/products?category=Sports & Outdoors' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-slate-400 hover:text-primary-400 flex items-center gap-2 group transition-colors">
                    <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-primary-500 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-white font-display font-semibold mb-6 text-lg">My Account</h3>
            <ul className="space-y-3">
              {[
                { label: 'My Profile', to: '/dashboard/profile' },
                { label: 'Order History', to: '/dashboard/orders' },
                { label: 'Wishlist', to: '/dashboard/wishlist' },
                { label: 'Saved Addresses', to: '/dashboard/addresses' },
                { label: 'Shopping Cart', to: '/cart' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-slate-400 hover:text-primary-400 flex items-center gap-2 group transition-colors">
                    <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-primary-500 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-display font-semibold mb-6 text-lg">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 group-hover:border-primary-500/50 transition-colors">
                    <MapPin className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm text-slate-400 pt-1 group-hover:text-slate-300 transition-colors">123 Commerce Street, Bangalore, KA 560001</span>
                </li>
                <li className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 group-hover:border-primary-500/50 transition-colors">
                    <Phone className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 group-hover:border-primary-500/50 transition-colors">
                    <Mail className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">hello@storehub.com</span>
                </li>
              </ul>
            </div>
            
            <div className="pt-2">
              <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                <div className="absolute inset-0 bg-primary-500/20 rounded-xl blur-md opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                <div className="relative flex bg-slate-900 border border-slate-800 rounded-xl overflow-hidden focus-within:border-primary-500/50 transition-colors p-1">
                  <input
                    type="email"
                    placeholder="Subscribe to newsletter"
                    className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none"
                  />
                  <button type="submit" className="w-9 h-9 rounded-lg bg-primary-600 hover:bg-primary-500 flex items-center justify-center text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-slate-800/80 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500 font-medium">
              © {new Date().getFullYear()} StoreHub. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500">
                Made with <Heart className="w-4 h-4 text-red-500 animate-pulse fill-red-500/20" /> in India
              </div>
              <div className="hidden sm:flex items-center gap-4 text-sm text-slate-500">
                <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
                <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
