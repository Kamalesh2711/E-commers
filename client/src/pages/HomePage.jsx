import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck, Clock, Star, TrendingUp, Sparkles, Send } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import API from '../api/axios';
import { PageLoader } from '../components/common/LoadingSpinner';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await API.get('/products?limit=8');
        setFeaturedProducts(data.products);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) return <PageLoader />;

  const categories = [
    { name: 'Electronics', icon: '💻', color: 'from-blue-500 to-cyan-400' },
    { name: 'Fashion', icon: '👗', color: 'from-pink-500 to-rose-400' },
    { name: 'Home & Living', icon: '🛋️', color: 'from-amber-500 to-orange-400' },
    { name: 'Sports', icon: '⚽', color: 'from-emerald-500 to-teal-400' },
  ];

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section - Premium gradient mesh with animated elements */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden bg-slate-950">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-600/30 blur-[120px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] rounded-full bg-indigo-600/30 blur-[120px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] animate-blob animation-delay-4000"></div>
          
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMTBoNDBNMTAgMHY0ME0wIDIwaDQwTTIwIDB2NDBNMCAzMGg0ME0zMCAwdjQwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3N2Zz4=')] opacity-50"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Text Content */}
            <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-2">
                <Sparkles className="w-4 h-4 text-primary-400" />
                <span className="text-sm font-medium text-primary-100">The New Standard in Shopping</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-white leading-[1.1] tracking-tight">
                Discover <br className="hidden lg:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-indigo-300 to-purple-400 animate-gradient-shift">
                  Premium Quality
                </span>
              </h1>
              
              <p className="text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Elevate your lifestyle with our curated collection of extraordinary products. Experience shopping that's designed around you.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
                <Link to="/products" className="btn-glow flex items-center gap-2 !px-8 !py-4 text-lg w-full sm:w-auto justify-center">
                  Shop Collection <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/products?category=Electronics" className="px-8 py-4 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all duration-300 w-full sm:w-auto text-center">
                  View Tech
                </Link>
              </div>
              
              {/* Trust badges */}
              <div className="flex items-center justify-center lg:justify-start gap-6 pt-8 border-t border-white/10">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-10 h-10 rounded-full border-2 border-slate-950 shadow-sm" />
                  ))}
                </div>
                <div className="text-sm text-slate-300">
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" />
                  </div>
                  <span className="font-medium text-white">4.9/5</span> from 10k+ reviews
                </div>
              </div>
            </div>
            
            {/* Right Visual Content (Floating Cards) */}
            <div className="hidden lg:block relative h-[600px] animate-fade-in">
              {/* Main big card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] bg-white rounded-2xl shadow-2xl shadow-primary-900/50 p-4 transform rotate-[-5deg] animate-float z-20 border border-white/20">
                <div className="aspect-[4/5] rounded-xl overflow-hidden mb-4 relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" alt="Headphones" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded">SONY WH-1000XM4</span>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-slate-400 text-xs font-medium">Top Rated</div>
                    <div className="text-slate-900 font-bold text-xl">₹24,990</div>
                  </div>
                  <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center shadow-lg">
                    <ShoppingBag className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              
              {/* Floating secondary card 1 */}
              <div className="absolute top-[10%] right-[5%] w-[220px] bg-white/90 backdrop-blur-md rounded-2xl shadow-xl shadow-indigo-900/30 p-3 transform rotate-[10deg] animate-float animation-delay-2000 z-10">
                <div className="aspect-square rounded-xl overflow-hidden mb-3">
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" alt="Watch" className="w-full h-full object-cover" />
                </div>
                <div className="text-slate-900 font-bold">Smart Watch series 7</div>
                <div className="text-primary-600 font-semibold text-sm">₹32,000</div>
              </div>
              
              {/* Floating secondary card 2 */}
              <div className="absolute bottom-[10%] left-[5%] w-[200px] bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-3 transform rotate-[-15deg] animate-float animation-delay-4000 z-30 flex items-center gap-3 border border-white">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Truck className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-sm">Free Delivery</div>
                  <div className="text-slate-500 text-xs">On all orders</div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 2. Features Banner */}
      <section className="bg-white border-b border-gray-100 relative z-20 -mt-8 mx-4 sm:mx-6 lg:mx-8 rounded-2xl shadow-xl shadow-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹999' },
              { icon: ShieldCheck, title: 'Secure Payment', desc: '100% protected' },
              { icon: Clock, title: '24/7 Support', desc: 'Dedicated team' },
              { icon: TrendingUp, title: 'Best Prices', desc: 'Guaranteed savings' }
            ].map((feature, idx) => (
              <div key={idx} className={`flex flex-col items-center text-center px-4 ${idx % 2 !== 0 ? 'border-l border-gray-100 md:border-none' : 'border-none'}`}>
                <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4 shadow-inner group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">{feature.title}</h3>
                <p className="text-xs text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Categories Section */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">Explore our wide range of premium collections</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-700 transition-colors group">
              View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link 
                key={category.name} 
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 aspect-square flex flex-col items-center justify-center p-6 text-center"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${category.color} shadow-lg flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:shadow-xl`}>
                  {category.icon}
                </div>
                <h3 className="font-display font-bold text-slate-900 text-lg group-hover:text-primary-600 transition-colors">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trending Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-600 font-bold text-sm tracking-wider uppercase mb-2 block">Trending Now</span>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle mx-auto">Handpicked favorites that our customers absolutely love. Grab them before they're gone.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/products" className="btn-outline inline-flex items-center gap-2">
              Explore Entire Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Promotional Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=2000&q=80" alt="Promo" className="w-full h-full object-cover opacity-20 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-xl">
            <span className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-bold uppercase tracking-wider rounded mb-6 shadow-lg shadow-amber-500/30">Limited Time Offer</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6 leading-tight">
              Summer Collection <br/> <span className="text-primary-400">End of Season Sale</span>
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Get up to 50% off on all premium electronics and fashion items. Don't miss out on the biggest sale of the year.
            </p>
            
            {/* Timer Mockup */}
            <div className="flex gap-4 mb-10">
              {[
                { label: 'Days', value: '03' },
                { label: 'Hours', value: '14' },
                { label: 'Mins', value: '45' },
                { label: 'Secs', value: '22' }
              ].map((time, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 mb-2">
                    <span className="text-2xl font-bold text-white">{time.value}</span>
                  </div>
                  <span className="text-xs text-slate-400 uppercase font-medium">{time.label}</span>
                </div>
              ))}
            </div>
            
            <Link to="/products" className="btn-primary !px-8 !py-3.5 text-lg inline-block">
              Shop The Sale
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Newsletter */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full border-[30px] border-primary-50 opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full border-[40px] border-indigo-50 opacity-50"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="card-glass bg-white/80 p-10 md:p-14 text-center border-white">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-8 h-8 text-primary-600 ml-1" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Subscribe to our Newsletter</h2>
            <p className="text-slate-500 mb-8 max-w-lg mx-auto">
              Get the latest updates on new products and upcoming sales directly in your inbox. No spam, we promise.
            </p>
            
            <form className="max-w-md mx-auto relative group" onSubmit={(e) => e.preventDefault()}>
              <div className="absolute inset-0 bg-primary-500/10 rounded-xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
              <div className="relative flex p-1.5 bg-white border border-gray-200 rounded-xl focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-500/10 transition-all shadow-sm">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-1 px-4 py-2 bg-transparent outline-none text-slate-700 placeholder:text-gray-400"
                  required
                />
                <button type="submit" className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;