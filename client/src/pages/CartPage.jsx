import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 bg-gray-50 pt-20">
        <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-8 shadow-xl shadow-gray-200/50 relative">
          <div className="absolute inset-0 bg-primary-100 rounded-full animate-ping opacity-20"></div>
          <ShoppingBag className="w-20 h-20 text-slate-300" />
        </div>
        <h2 className="text-3xl font-display font-extrabold text-slate-900 mb-4 text-center">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-md text-center">Looks like you haven't added anything to your cart yet. Discover our premium collection.</p>
        <Link to="/products" className="btn-glow flex items-center gap-2">
          Start Shopping <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 999 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900">Shopping Cart</h1>
            <p className="text-slate-500 mt-2 font-medium">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          <Link to="/products" className="text-primary-600 font-semibold hover:text-primary-700 hover:underline underline-offset-4 decoration-2">
            Continue Shopping
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-4 p-6 bg-gray-50 border-b border-gray-100 text-sm font-bold text-slate-500 uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>
              
              <div className="divide-y divide-gray-100">
                {cart.map((item, idx) => (
                  <div key={item._id} className="p-6 flex flex-col sm:grid sm:grid-cols-12 gap-6 items-center animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                    {/* Mobile: Top row with delete */}
                    <div className="w-full flex justify-between items-start sm:hidden mb-2">
                      <Link to={`/product/${item._id}`} className="font-display font-bold text-lg text-slate-900 line-clamp-2">
                        {item.name}
                      </Link>
                      <button 
                        onClick={() => removeFromCart(item._id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Product Info */}
                    <div className="col-span-6 flex items-center gap-6 w-full">
                      <Link to={`/product/${item._id}`} className="shrink-0 group">
                        <div className="w-28 h-28 bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden relative">
                          <img 
                            src={item.image || item.images?.[0]} 
                            alt={item.name} 
                            className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                          />
                        </div>
                      </Link>
                      <div className="hidden sm:block flex-1">
                        <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider mb-1 block">
                          {item.brand || 'Premium'}
                        </span>
                        <Link to={`/product/${item._id}`} className="font-display font-bold text-lg text-slate-900 line-clamp-2 hover:text-primary-600 transition-colors mb-2">
                          {item.name}
                        </Link>
                        <div className="text-primary-600 font-bold">₹{item.price.toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                    
                    {/* Price (Mobile) */}
                    <div className="w-full sm:hidden text-primary-600 font-bold text-lg">
                      ₹{item.price.toLocaleString('en-IN')}
                    </div>

                    {/* Quantity */}
                    <div className="col-span-3 flex justify-center w-full sm:w-auto">
                      <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-1 w-32 sm:w-28">
                        <button 
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                        >-</button>
                        <span className="font-semibold text-slate-900">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                          disabled={item.quantity >= item.stock}
                        >+</button>
                      </div>
                    </div>

                    {/* Total & Delete (Desktop) */}
                    <div className="col-span-3 flex justify-between sm:justify-end items-center w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-0 border-gray-100">
                      <span className="sm:hidden text-slate-500 font-medium">Subtotal:</span>
                      <div className="flex items-center gap-6">
                        <span className="font-display font-bold text-xl text-slate-900">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                        <button 
                          onClick={() => removeFromCart(item._id)}
                          className="hidden sm:flex p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/50 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-600">
                  <span className="font-medium">Subtotal ({cart.length} items)</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span className="font-medium">Shipping</span>
                  {shipping === 0 ? (
                    <span className="font-bold text-emerald-600">Free</span>
                  ) : (
                    <span className="font-bold text-slate-900">₹{shipping.toLocaleString('en-IN')}</span>
                  )}
                </div>
                {shipping > 0 && (
                  <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg border border-amber-100/50">
                    Add ₹{(1000 - subtotal).toLocaleString('en-IN')} more to get free shipping!
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold text-slate-900">Total</span>
                  <div className="text-right">
                    <div className="text-3xl font-display font-extrabold text-primary-600">
                      ₹{total.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">Including GST</div>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="btn-glow w-full flex justify-center items-center gap-2 !py-4 text-lg mb-6"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center text-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <ShieldCheck className="w-6 h-6 text-emerald-500 mb-2" />
                  <span className="text-xs font-semibold text-slate-700">Secure Checkout</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <CreditCard className="w-6 h-6 text-blue-500 mb-2" />
                  <span className="text-xs font-semibold text-slate-700">All Cards Accepted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;