import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, ArrowLeft, Truck, CreditCard, MapPin, CheckCircle2, CircleDashed, ChevronRight } from 'lucide-react';
import API from '../../api/axios';
import { PageLoader } from '../../components/common/LoadingSpinner';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await API.get(`/orders/${id}`);
        setOrder(data.order);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <PageLoader />;
  if (!order) return <div className="p-8 text-center text-slate-500">Order not found</div>;

  // Order status logic for timeline
  const statuses = ['processing', 'confirmed', 'shipped', 'delivered'];
  const currentStatusIndex = order.status === 'cancelled' ? -1 : statuses.indexOf(order.status);

  return (
    <div>
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <Link to="/dashboard/orders" className="w-10 h-10 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center text-slate-500 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl md:text-2xl font-display font-bold text-slate-900">Order Details</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-mono text-slate-500">#{order._id.substring(18)}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        </div>
        
        {/* Status Badge */}
        <div className={`px-4 py-2 rounded-xl text-sm font-bold capitalize border flex items-center gap-2 ${
          order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
          order.status === 'cancelled' ? 'bg-red-50 text-red-600 border-red-200' :
          'bg-primary-50 text-primary-600 border-primary-200'
        }`}>
          {order.status === 'delivered' ? <CheckCircle2 className="w-4 h-4" /> : 
           order.status === 'cancelled' ? <Package className="w-4 h-4" /> : <Truck className="w-4 h-4 animate-bounce-soft" />}
          {order.status}
        </div>
      </div>

      {/* Tracking Timeline */}
      {order.status !== 'cancelled' && (
        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 md:p-8 mb-8 overflow-x-auto">
          <h3 className="font-bold text-slate-900 mb-6">Tracking Status</h3>
          <div className="flex items-center justify-between min-w-[500px] relative">
            <div className="absolute left-0 top-6 w-full h-1 bg-gray-100 rounded-full z-0"></div>
            <div 
              className="absolute left-0 top-6 h-1 bg-emerald-500 rounded-full z-0 transition-all duration-1000"
              style={{ width: `${currentStatusIndex >= 0 ? (currentStatusIndex / (statuses.length - 1)) * 100 : 0}%` }}
            ></div>
            
            {[
              { label: 'Processing', icon: Package },
              { label: 'Confirmed', icon: CheckCircle2 },
              { label: 'Shipped', icon: Truck },
              { label: 'Delivered', icon: MapPin }
            ].map((step, idx) => {
              const isCompleted = idx <= currentStatusIndex;
              const isCurrent = idx === currentStatusIndex;
              return (
                <div key={step.label} className="relative z-10 flex flex-col items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-all duration-500 ${
                    isCompleted ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-gray-100 text-gray-400'
                  } ${isCurrent ? 'scale-110' : ''}`}>
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                  </div>
                  <span className={`text-sm font-bold ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4 text-slate-900 font-bold">
            <MapPin className="w-5 h-5 text-primary-500" /> Shipping Address
          </div>
          <div className="text-sm text-slate-600 space-y-1.5 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <p className="font-bold text-slate-900">{order.user.name}</p>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
            <p className="font-medium text-slate-800">{order.shippingAddress.country}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4 text-slate-900 font-bold">
            <CreditCard className="w-5 h-5 text-primary-500" /> Payment Info
          </div>
          <div className="text-sm text-slate-600 space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100 h-[calc(100%-2.5rem)]">
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wider font-bold mb-1">Method</p>
              <p className="font-medium text-slate-900 capitalize">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wider font-bold mb-1">Status</p>
              <p className={`font-bold capitalize ${order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {order.paymentStatus}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4 text-slate-900 font-bold">
            <Package className="w-5 h-5 text-primary-500" /> Order Summary
          </div>
          <div className="text-sm text-slate-600 space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100 h-[calc(100%-2.5rem)] flex flex-col">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">₹{order.subtotal?.toLocaleString('en-IN') || (order.totalPrice - order.shippingPrice + (order.discount || 0)).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-medium text-slate-900">₹{order.shippingPrice.toLocaleString('en-IN')}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span>
                <span>-₹{order.discount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-3 border-t border-gray-200 mt-auto">
              <span className="font-bold text-slate-900">Total</span>
              <span className="text-lg font-display font-bold text-primary-600">₹{order.totalPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-display font-bold text-slate-900 mb-4">Items in Order</h3>
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden mb-8">
        <div className="divide-y divide-gray-100">
          {order.items.map(item => (
            <div key={item._id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 hover:bg-gray-50 transition-colors">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-50 border border-gray-200 overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product}`} className="font-display font-bold text-lg text-slate-900 hover:text-primary-600 line-clamp-1 mb-1">
                  {item.name}
                </Link>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                  <p>Price: <span className="font-medium text-slate-900">₹{item.price.toLocaleString('en-IN')}</span></p>
                  <p>Qty: <span className="font-medium text-slate-900">{item.quantity}</span></p>
                </div>
              </div>
              <div className="font-display font-bold text-xl text-slate-900 shrink-0 mt-2 sm:mt-0">
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;