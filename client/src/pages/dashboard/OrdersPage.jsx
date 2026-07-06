import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Eye, ArrowRight, Clock, CheckCircle2, Truck, XCircle } from 'lucide-react';
import API from '../../api/axios';
import { PageLoader } from '../../components/common/LoadingSpinner';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/my');
        setOrders(data.orders);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <PageLoader />;

  const getStatusDetails = (status) => {
    switch (status) {
      case 'delivered': 
        return { color: 'bg-emerald-50 text-emerald-600 border-emerald-200', icon: CheckCircle2 };
      case 'processing': 
        return { color: 'bg-amber-50 text-amber-600 border-amber-200', icon: Clock };
      case 'shipped': 
        return { color: 'bg-blue-50 text-blue-600 border-blue-200', icon: Truck };
      case 'cancelled': 
        return { color: 'bg-red-50 text-red-600 border-red-200', icon: XCircle };
      default: 
        return { color: 'bg-primary-50 text-primary-600 border-primary-200', icon: Package };
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
          <Package className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Order History</h2>
          <p className="text-sm text-slate-500">Track and manage your recent orders</p>
        </div>
      </div>
      
      {orders.length === 0 ? (
        <div className="text-center py-16 bg-gray-50/50 rounded-3xl border border-gray-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 mb-6">
            <Package className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No orders yet</h3>
          <p className="text-slate-500 mb-8 max-w-sm">When you place an order, it will appear here so you can track its status.</p>
          <Link to="/products" className="btn-primary flex items-center gap-2">Start Shopping <ArrowRight className="w-4 h-4" /></Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order, idx) => {
            const statusInfo = getStatusDetails(order.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <div 
                key={order._id} 
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Header */}
                <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div>
                      <p className="text-slate-500 mb-0.5">Order Placed</p>
                      <p className="font-semibold text-slate-900">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-0.5">Total</p>
                      <p className="font-semibold text-slate-900">₹{order.totalPrice.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-0.5">Order ID</p>
                      <p className="font-mono font-medium text-slate-700">{order._id.substring(18)}</p>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/dashboard/order/${order._id}`}
                    className="shrink-0 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-primary-600 hover:bg-primary-50 hover:border-primary-200 transition-colors"
                  >
                    View Details <Eye className="w-4 h-4" />
                  </Link>
                </div>
                
                {/* Body */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-bold capitalize ${statusInfo.color}`}>
                      <StatusIcon className="w-4 h-4" /> {order.status}
                    </div>
                    {order.status === 'delivered' && (
                      <span className="text-sm text-slate-500 font-medium">on {new Date(order.updatedAt || order.createdAt).toLocaleDateString()}</span>
                    )}
                  </div>
                  
                  <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                    {order.items.slice(0, 4).map((item) => (
                      <div key={item._id} className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl border border-gray-200 overflow-hidden bg-gray-50 group">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                        {item.quantity > 1 && (
                          <div className="absolute top-1 right-1 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                            x{item.quantity}
                          </div>
                        )}
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center">
                        <span className="text-slate-500 font-bold">+{order.items.length - 4}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;