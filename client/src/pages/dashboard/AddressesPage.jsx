import { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import toast from 'react-hot-toast';

const AddressesPage = () => {
  const { user, updateProfile } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    isDefault: false
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const addresses = [...(user.addresses || []), formData];
      // If this is set as default, we might need logic to unset others, but API should ideally handle or we do it here.
      if (formData.isDefault) {
        addresses.forEach(a => {
          if (a !== formData) a.isDefault = false;
        });
      }
      await updateProfile({ addresses });
      setIsAdding(false);
      setFormData({ street: '', city: '', state: '', zip: '', country: '', isDefault: false });
      toast.success('Address added successfully');
    } catch (error) {
      toast.error('Failed to add address');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this address?')) return;
    try {
      const addresses = user.addresses.filter(a => a._id !== id);
      await updateProfile({ addresses });
      toast.success('Address removed');
    } catch (error) {
      toast.error('Failed to remove address');
    }
  };

  const setAsDefault = async (id) => {
    try {
      const addresses = user.addresses.map(a => ({
        ...a,
        isDefault: a._id === id
      }));
      await updateProfile({ addresses });
      toast.success('Default address updated');
    } catch (error) {
      toast.error('Failed to update default address');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900">Saved Addresses</h2>
            <p className="text-sm text-slate-500">Manage your shipping destinations</p>
          </div>
        </div>
        {!isAdding && (
          <button 
            onClick={() => setIsAdding(true)}
            className="btn-primary flex items-center gap-2 !py-2 !px-4 text-sm"
          >
            <Plus className="w-4 h-4" /> Add New
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8 animate-fade-in-down">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Add New Address</h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Street Address</label>
              <input 
                type="text" 
                required 
                value={formData.street}
                onChange={(e) => setFormData({...formData, street: e.target.value})}
                className="input-field bg-white" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">City</label>
                <input 
                  type="text" 
                  required 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="input-field bg-white" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">State</label>
                <input 
                  type="text" 
                  required 
                  value={formData.state}
                  onChange={(e) => setFormData({...formData, state: e.target.value})}
                  className="input-field bg-white" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">ZIP Code</label>
                <input 
                  type="text" 
                  required 
                  value={formData.zip}
                  onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  className="input-field bg-white" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Country</label>
                <input 
                  type="text" 
                  required 
                  value={formData.country}
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                  className="input-field bg-white" 
                />
              </div>
            </div>
            
            <label className="flex items-center gap-2 cursor-pointer mt-4">
              <input 
                type="checkbox" 
                checked={formData.isDefault}
                onChange={(e) => setFormData({...formData, isDefault: e.target.checked})}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500 rounded border-gray-300"
              />
              <span className="text-sm font-medium text-slate-700">Set as default shipping address</span>
            </label>

            <div className="flex gap-3 pt-4 border-t border-gray-200 mt-6">
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Saving...' : 'Save Address'}
              </button>
              <button type="button" onClick={() => setIsAdding(false)} className="btn-ghost">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {(!user?.addresses || user.addresses.length === 0) && !isAdding ? (
        <div className="text-center py-16 bg-gray-50/50 rounded-3xl border border-gray-100 border-dashed">
          <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">No addresses saved</h3>
          <p className="text-slate-500">Add an address to make your checkout faster.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {user?.addresses?.map((addr) => (
            <div key={addr._id} className={`rounded-2xl p-6 border-2 relative transition-all ${addr.isDefault ? 'border-primary-500 bg-primary-50/30 shadow-sm' : 'border-gray-100 hover:border-gray-300'}`}>
              {addr.isDefault && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-primary-600 text-xs font-bold uppercase tracking-wider bg-primary-100 px-2 py-1 rounded">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Default
                </div>
              )}
              
              <div className="text-slate-600 space-y-1 mt-2">
                <p className="font-bold text-slate-900 mb-3">{user.name}</p>
                <p>{addr.street}</p>
                <p>{addr.city}, {addr.state} {addr.zip}</p>
                <p className="font-medium text-slate-800">{addr.country}</p>
              </div>
              
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100">
                {!addr.isDefault && (
                  <button onClick={() => setAsDefault(addr._id)} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                    Set Default
                  </button>
                )}
                <button onClick={() => handleDelete(addr._id)} className="text-sm font-semibold text-red-500 hover:text-red-600 ml-auto flex items-center gap-1">
                  <Trash2 className="w-4 h-4" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressesPage;