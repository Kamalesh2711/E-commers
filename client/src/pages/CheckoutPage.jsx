import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, MapPin, Package, ShieldCheck, ChevronRight, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  const subtotal = getCartTotal();
  const shipping = subtotal > 999 ? 0 : 50;
  const total = subtotal + shipping - discount;

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    try {
      const { data } = await API.post('/coupons/validate', { code: couponCode });
      setDiscount(data.discount);
      toast.success('Coupon applied successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid coupon');
      setDiscount(0);
    }
  };

  const handlePlaceOrder = async () => {
    if (!shippingAddress) {
      toast.error('Please select a shipping address');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        orderItems: cart.map(item => ({
          name: item.name,
          quantity: item.quantity,
          image: item.image || item.images?.[0],
          price: item.price,
          product: item._id
        })),
        shippingAddress: user.addresses.find(a => a._id === shippingAddress),
        paymentMethod,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        totalPrice: total,
        couponCode: discount > 0 ? couponCode : undefined,
        discount
      };

      const { data } = await API.post('/orders', orderData);
      clearCart();
      navigate('/order-success', { state: { orderId: data.order._id } });
    } catch (error) {
      toast.error('Error placing order');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, title: 'Shipping', icon: MapPin },
    { num: 2, title: 'Payment', icon: CreditCard },
    { num: 3, title: 'Review', icon: Package }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-extrabold text-slate-900 mb-8 text-center">Checkout</h1>
        
        {/* Animated Stepper */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            {/* Connecting lines */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 z-0 rounded-full"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 z-0 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            ></div>

            {/* Steps */}
            {steps.map((s, idx) => (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                    step > s.num 
                      ? 'bg-primary-600 border-white text-white shadow-lg' 
                      : step === s.num 
                        ? 'bg-white border-primary-600 text-primary-600 shadow-md scale-110' 
                        : 'bg-white border-gray-200 text-gray-400'
                  }`}
                >
                  {step > s.num ? <Check className="w-5 h-5 animate-scale-in" /> : <s.icon className="w-5 h-5" />}
                </div>
                <span className={`absolute -bottom-7 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-300 ${
                  step >= s.num ? 'text-primary-700' : 'text-gray-400'
                }`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mt-16">
          {/* Main Checkout Area */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 relative overflow-hidden min-h-[400px]">
              
              {/* Step 1: Shipping Address */}
              <div className={`transition-all duration-500 absolute inset-0 p-6 sm:p-8 bg-white ${step === 1 ? 'opacity-100 translate-x-0 relative z-10' : 'opacity-0 -translate-x-full pointer-events-none'}`}>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900">Select Shipping Address</h2>
                </div>
                
                {user?.addresses?.length === 0 ? (
                  <div className="text-center py-10 px-4 bg-gray-50 rounded-2xl border border-gray-200 border-dashed">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4 font-medium">You don't have any saved addresses.</p>
                    <button onClick={() => navigate('/dashboard/addresses')} className="btn-outline">Add New Address</button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {user?.addresses?.map((addr) => (
                      <div 
                        key={addr._id}
                        onClick={() => setShippingAddress(addr._id)}
                        className={`cursor-pointer rounded-2xl p-5 border-2 transition-all duration-200 relative ${
                          shippingAddress === addr._id 
                            ? 'border-primary-500 bg-primary-50/50 shadow-md' 
                            : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {shippingAddress === addr._id && (
                          <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center text-white animate-scale-in">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                        {addr.isDefault && (
                          <span className="badge-primary mb-3">Default</span>
                        )}
                        <div className="text-sm text-slate-600 space-y-1.5 mt-2">
                          <p className="font-bold text-slate-900">{user.name}</p>
                          <p>{addr.street}</p>
                          <p>{addr.city}, {addr.state} {addr.zip}</p>
                          <p className="font-medium text-slate-800">{addr.country}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={() => setStep(2)} 
                    disabled={!shippingAddress}
                    className="btn-primary flex items-center gap-2"
                  >
                    Continue to Payment <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Step 2: Payment Method */}
              <div className={`transition-all duration-500 absolute inset-0 p-6 sm:p-8 bg-white ${step === 2 ? 'opacity-100 translate-x-0 relative z-10' : 'opacity-0 translate-x-full pointer-events-none'}`}>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900">Select Payment Method</h2>
                </div>
                
                <div className="space-y-4">
                  {[
                    { id: 'card', title: 'Credit / Debit Card', icon: CreditCard, desc: 'Pay securely with your bank card' },
                    { id: 'upi', title: 'UPI', icon: ShieldCheck, desc: 'Pay via Google Pay, PhonePe, etc.' },
                    { id: 'cod', title: 'Cash on Delivery', icon: Package, desc: 'Pay when your order arrives' }
                  ].map(method => (
                    <label 
                      key={method.id}
                      className={`flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                        paymentMethod === method.id 
                          ? 'border-primary-500 bg-primary-50/50' 
                          : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="payment" 
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mt-1 w-5 h-5 text-primary-600 focus:ring-primary-500 border-gray-300"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <method.icon className={`w-5 h-5 ${paymentMethod === method.id ? 'text-primary-600' : 'text-gray-400'}`} />
                          <h3 className="font-bold text-slate-900">{method.title}</h3>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
                
                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(1)} className="btn-ghost">Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary flex items-center gap-2">
                    Review Order <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Step 3: Review Order */}
              <div className={`transition-all duration-500 absolute inset-0 p-6 sm:p-8 bg-white ${step === 3 ? 'opacity-100 translate-x-0 relative z-10' : 'opacity-0 translate-x-full pointer-events-none'}`}>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                    <Package className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900">Review Your Order</h2>
                </div>
                
                <div className="space-y-6">
                  {/* Summary of selections */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex justify-between">
                        Shipping To <button onClick={() => setStep(1)} className="text-primary-600 hover:underline">Edit</button>
                      </div>
                      <p className="text-sm text-slate-700 font-medium line-clamp-2">
                        {user?.addresses?.find(a => a._id === shippingAddress)?.street}, {user?.addresses?.find(a => a._id === shippingAddress)?.city}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex justify-between">
                        Payment <button onClick={() => setStep(2)} className="text-primary-600 hover:underline">Edit</button>
                      </div>
                      <p className="text-sm text-slate-700 font-medium capitalize">
                        {paymentMethod === 'card' ? 'Credit/Debit Card' : paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod}
                      </p>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 text-sm font-bold text-slate-700">Order Items</div>
                    <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto p-2">
                      {cart.map((item) => (
                        <div key={item._id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                          <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                            <img src={item.image || item.images?.[0]} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                            <p className="text-xs text-slate-500">Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</p>
                          </div>
                          <div className="text-sm font-bold text-slate-900 shrink-0">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex justify-between items-center">
                  <button onClick={() => setStep(2)} className="btn-ghost">Back</button>
                  <button 
                    onClick={handlePlaceOrder} 
                    disabled={loading}
                    className="btn-glow flex items-center gap-2"
                  >
                    {loading ? 'Processing...' : 'Place Order Securely'} <Lock className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/50 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="text-xl font-display font-bold text-slate-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h2>
              
              {/* Coupon */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code"
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none uppercase font-mono"
                    disabled={discount > 0}
                  />
                  <button 
                    onClick={discount > 0 ? () => { setDiscount(0); setCouponCode(''); } : handleApplyCoupon}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                      discount > 0 ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {discount > 0 ? 'Remove' : 'Apply'}
                  </button>
                </div>
                {discount > 0 && <p className="text-xs text-emerald-600 mt-2 font-medium flex items-center gap-1"><Check className="w-3 h-3" /> Coupon applied successfully</p>}
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="font-bold text-emerald-600">Free</span>
                  ) : (
                    <span className="font-bold text-slate-900">₹{shipping.toLocaleString('en-IN')}</span>
                  )}
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold text-slate-900">Total</span>
                  <div className="text-right">
                    <div className="text-3xl font-display font-extrabold text-primary-600">
                      ₹{total.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                256-bit SSL encryption for secure payment
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;