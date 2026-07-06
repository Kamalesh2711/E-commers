import { useState, useEffect } from 'react';
import { Users, Package, ShoppingCart, IndianRupee, TrendingUp, ArrowUpRight } from 'lucide-react';
import API from '../../api/axios';
import { PageLoader } from '../../components/common/LoadingSpinner';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, productsRes, ordersRes] = await Promise.all([
          API.get('/users'),
          API.get('/products'),
          API.get('/orders')
        ]);

        const orders = ordersRes.data.orders || [];
        const revenue = orders.reduce((acc, item) => acc + (item.totalPrice || 0), 0);

        setStats({
          totalUsers: usersRes.data.users?.length || 0,
          totalProducts: productsRes.data.total || 0,
          totalOrders: orders.length,
          totalRevenue: revenue
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  if (loading) return <PageLoader />;

  const statCards = [
    { 
      title: 'Total Revenue', 
      value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`, 
      icon: IndianRupee, 
      color: 'from-emerald-500 to-teal-400',
      textColor: 'text-emerald-500',
      bgLight: 'bg-emerald-50',
      trend: '+12.5%'
    },
    { 
      title: 'Total Orders', 
      value: stats.totalOrders, 
      icon: ShoppingCart, 
      color: 'from-blue-500 to-indigo-500',
      textColor: 'text-blue-500',
      bgLight: 'bg-blue-50',
      trend: '+8.2%'
    },
    { 
      title: 'Products', 
      value: stats.totalProducts, 
      icon: Package, 
      color: 'from-amber-500 to-orange-400',
      textColor: 'text-amber-500',
      bgLight: 'bg-amber-50',
      trend: '+2.4%'
    },
    { 
      title: 'Total Users', 
      value: stats.totalUsers, 
      icon: Users, 
      color: 'from-purple-500 to-pink-500',
      textColor: 'text-purple-500',
      bgLight: 'bg-purple-50',
      trend: '+18.1%'
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back, here's what's happening with your store today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, idx) => (
          <div 
            key={stat.title} 
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group animate-fade-in-up"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {/* Decorative bg element */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-gradient-to-br ${stat.color} opacity-10 group-hover:scale-110 transition-transform origin-top-right`}></div>
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bgLight} ${stat.textColor}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                <TrendingUp className="w-3 h-3" /> {stat.trend}
              </div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-slate-500 text-sm font-semibold mb-1">{stat.title}</h3>
              <p className="text-3xl font-display font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-fade-in-up animation-delay-400">
          <h2 className="text-lg font-display font-bold text-slate-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/products" className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-colors border border-transparent hover:border-primary-100 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform">
                <Package className="w-6 h-6 text-slate-400 group-hover:text-primary-600" />
              </div>
              <span className="font-semibold text-sm">Add Product</span>
            </Link>
            <Link to="/admin/orders" className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-colors border border-transparent hover:border-primary-100 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform">
                <ShoppingCart className="w-6 h-6 text-slate-400 group-hover:text-primary-600" />
              </div>
              <span className="font-semibold text-sm">Manage Orders</span>
            </Link>
          </div>
        </div>

        {/* Recent Activity (Mock) */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-fade-in-up animation-delay-500">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-display font-bold text-slate-900">Recent Activity</h2>
            <button className="text-sm text-primary-600 font-semibold hover:text-primary-700">View All</button>
          </div>
          <div className="space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                  <ShoppingCart className="w-5 h-5 text-indigo-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">New order #{(Math.random()*10000).toFixed(0)}</p>
                  <p className="text-xs text-slate-500 mt-0.5">2 mins ago</p>
                </div>
                <div className="ml-auto">
                  <span className="text-sm font-bold text-slate-900">₹{(Math.random()*5000 + 1000).toFixed(0)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;