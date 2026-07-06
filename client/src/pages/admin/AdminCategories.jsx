import { useState, useEffect } from 'react';
import { Plus, Trash2, FolderOpen, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../../api/axios';
import { PageLoader } from '../../components/common/LoadingSpinner';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      const { data } = await API.get('/categories');
      setCategories(data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return;
    
    setSubmitting(true);
    try {
      const { data } = await API.post('/categories', { name, description });
      toast.success('Category created');
      setCategories([...categories, data.category]);
      setName('');
      setDescription('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error creating category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await API.delete(`/categories/${id}`);
        toast.success('Category deleted');
        setCategories(categories.filter(c => c._id !== id));
      } catch (error) {
        toast.error(error.response?.data?.message || 'Error deleting category');
      }
    }
  };

  if (loading) return <PageLoader />;

  // Color palette for category cards
  const colorPalette = [
    'from-blue-500 to-cyan-400',
    'from-pink-500 to-rose-400',
    'from-amber-500 to-orange-400',
    'from-emerald-500 to-teal-400',
    'from-purple-500 to-violet-400',
    'from-indigo-500 to-blue-400',
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Category Grid */}
      <div className="lg:w-2/3">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900">Categories Management</h1>
          <p className="text-slate-500 mt-1">Organize your products into categories.</p>
        </div>
        
        {categories.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 border-dashed p-16 text-center">
            <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No categories yet</h3>
            <p className="text-slate-500">Create your first category using the form.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((category, idx) => (
              <div 
                key={category._id} 
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all group relative overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {/* Decorative color strip */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${colorPalette[idx % colorPalette.length]}`}></div>
                
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorPalette[idx % colorPalette.length]} flex items-center justify-center text-white font-bold text-lg shadow-lg shrink-0`}>
                      {category.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-slate-900 text-lg">{category.name}</h3>
                      <p className="text-sm text-slate-500 line-clamp-2 mt-1">{category.description || 'No description provided'}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleDelete(category._id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Category Form */}
      <div className="lg:w-1/3">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
              <Tag className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-display font-bold text-slate-900">New Category</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field bg-gray-50 border-gray-200"
                placeholder="e.g. Electronics"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description (Optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field bg-gray-50 border-gray-200 resize-none"
                rows="3"
                placeholder="Brief description..."
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              disabled={submitting || !name}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {submitting ? 'Creating...' : 'Create Category'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminCategories;