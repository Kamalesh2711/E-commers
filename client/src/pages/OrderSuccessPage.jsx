import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Package, MapPin, Truck, ChevronRight } from 'lucide-react';

const OrderSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);

  const orderId = location.state?.orderId;

  useEffect(() => {
    if (!orderId) {
      navigate('/');
    }

    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [orderId, navigate]);

  if (!orderId) return null;

  const timelineSteps = [
    { title: 'Order Placed', time: 'Just now', icon: Package, active: true },
    { title: 'Processing', time: 'Pending', icon: Check, active: false },
    { title: 'Shipped', time: 'Pending', icon: Truck, active: false },
    { title: 'Delivered', time: 'Pending', icon: MapPin, active: false }
  ];

  // Generate confetti pieces for CSS-only animation
  const confettiPieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 3}s`,
    duration: `${2 + Math.random() * 3}s`,
    color: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 6)],
    size: `${4 + Math.random() * 6}px`,
    rotation: `${Math.random() * 360}deg`,
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-20 relative overflow-hidden">
      {/* CSS Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          {confettiPieces.map((piece) => (
            <div
              key={piece.id}
              className="absolute -top-4 animate-[confettiFall_linear_forwards]"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                width: piece.size,
                height: piece.size,
                backgroundColor: piece.color,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                transform: `rotate(${piece.rotation})`,
              }}
            />
          ))}
          <style>{`
            @keyframes confettiFall {
              0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
              100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
            }
          `}</style>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col items-center">
        
        {/* Animated Checkmark */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20"></div>
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center border-4 border-white shadow-xl shadow-emerald-500/20 relative z-10">
            <svg className="w-12 h-12 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" className="animate-[dash_1s_ease-in-out_forwards]" strokeDasharray="100" strokeDashoffset="100" />
            </svg>
          </div>
          <style>{`
            @keyframes dash {
              to { stroke-dashoffset: 0; }
            }
          `}</style>
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-4 text-center tracking-tight animate-fade-in-up">
          Thank you for your order!
        </h1>
        <p className="text-slate-500 text-lg mb-2 text-center animate-fade-in-up">
          Your order has been placed and is being processed.
        </p>
        <p className="text-slate-900 font-mono font-bold bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm mb-12 animate-fade-in-up">
          Order ID: {orderId.substring(18)}
        </p>

        {/* Order Tracking Timeline */}
        <div className="w-full bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg shadow-gray-200/50 border border-gray-100 animate-fade-in-up">
          <h2 className="text-xl font-display font-bold text-slate-900 mb-8 border-b border-gray-100 pb-4">Order Status</h2>
          
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[22px] top-[10px] bottom-[10px] w-0.5 bg-gray-100 z-0"></div>
            
            <div className="space-y-8 relative z-10">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-6">
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-sm transition-all duration-500 ${
                    step.active ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div className="pt-2">
                    <h3 className={`font-bold ${step.active ? 'text-slate-900' : 'text-slate-500'}`}>{step.title}</h3>
                    <p className="text-sm text-slate-500">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full max-w-md animate-fade-in-up">
          <Link 
            to={`/dashboard/order/${orderId}`} 
            className="btn-outline w-full flex justify-center items-center gap-2 !py-3.5"
          >
            View Order Details
          </Link>
          <Link 
            to="/products" 
            className="btn-primary w-full flex justify-center items-center gap-2 !py-3.5"
          >
            Continue Shopping <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;