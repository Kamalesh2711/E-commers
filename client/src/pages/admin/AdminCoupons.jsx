import { useState, useEffect } from 'react';
import { Plus, Trash2, Ticket, CheckCircle2, XCircle, Calendar, IndianRupee } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../../api/axios';
import { PageLoader } from '../../components/common/LoadingSpinner';

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchCoupons = async () => {
    try {
      const { data } = await API.get('/coupons');
      setCoupons(data.coupons);
    } catch (error) {
      console.error('Error fetching coupons:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code || !discount || !expiryDate) return;
    
    setSubmitting(true);
    try {
      const { data } = await API.post('/coupons', { 
        code: code.toUpperCase(), 
        discount: Number(discount), 
        expiryDate, 
        isActive 
      });
      toast.success('Coupon created');
      setCoupons([...coupons, data.coupon]);
      setCode('');
      setDiscount('');
      setExpiryDate('');
      setIsActive(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error creating coupon');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this coupon?')) {
      try {
        await API.delete(`/coupons/${id}`);
        toast.success('Coupon deleted');
        setCoupons(coupons.filter(c => c._id !== id));
      } catch (error) {
        toast.error(error.response?.data?.message || 'Error deleting coupon');
      }
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Coupons Grid */}
      <div className="lg:w-2/3">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900">Coupons Management</h1>
          <p className="text-slate-500 mt-1">Create and manage promotional discount coupons.</p>
        </div>
        
        {coupons.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 border-dashed p-16 text-center">
            <Ticket className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No coupons yet</h3>
            <p className="text-slate-500">Create your first coupon using the form.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coupons.map((coupon, idx) => {
              const isValid = coupon.isActive && new Date(coupon.expiryDate) > new Date();
              
              return (
                <div 
                  key={coupon._id}
                  className="relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-all animate-fade-in-up"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  {/* Ticket-style notches */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 bg-slate-50 rounded-full border border-gray-100 transform -translate-y-1/2 z-10"></div>
                  <div className="absolute top-1/2 -right-3 w-6 h-6 bg-slate-50 rounded-full border border-gray-100 transform -translate-y-1/2 z-10"></div>
                  
                  <div className="p-5 pl-7 pr-7 flex items-center gap-5">
                    {/* Left: Discount badge */}
                    <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0 shadow-inner ${
                      isValid ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <IndianRupee className="w-4 h-4 mb-0.5" />
                      <span className="text-2xl font-display font-extrabold leading-none">{coupon.discount}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">OFF</span>
                    </div>
                    
                    {/* Right: Details */}
                    <div className="flex-1 min-w-0 border-l-2 border-dashed border-gray-200 pl-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono font-extrabold text-slate-900 text-lg tracking-wider">{coupon.code}</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          isValid 
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                            : 'bg-red-50 text-red-500 border border-red-200'
                        }`}>
                          {isValid ? <><CheckCircle2 className="w-3 h-3" /> Active</> : <><XCircle className="w-3 h-3" /> Expired</>}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        Expires: {new Date(coupon.expiryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    
                    {/* Delete button */}
                    <button 
                      onClick={() => handleDelete(coupon._id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                      title="Delete Coupon"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Coupon Form */}
      <div className="lg:w-1/3">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
              <Ticket className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-display font-bold text-slate-900">Create Coupon</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Coupon Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="input-field bg-gray-50 border-gray-200 uppercase font-mono tracking-wider"
                placeholder="e.g. SUMMER500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Discount Amount (₹)</label>
              <input
                type="number"
                required
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="input-field bg-gray-50 border-gray-200"
                placeholder="500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Expiry Date</label>
              <input
                type="date"
                required
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="input-field bg-gray-50 border-gray-200"
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors">
              <input 
                type="checkbox" 
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500 rounded border-gray-300"
              />
              <div>
                <span className="text-sm font-semibold text-slate-700">Active Coupon</span>
                <p className="text-xs text-slate-500">Customers can use this coupon at checkout</p>
              </div>
            </label>
            
            <button 
              type="submit" 
              disabled={submitting || !code || !discount || !expiryDate}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            >
              <Plus className="w-4 h-4" />
              {submitting ? 'Creating...' : 'Create Coupon'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminCoupons;