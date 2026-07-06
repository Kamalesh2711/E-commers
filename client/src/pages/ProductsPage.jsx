import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Filter, SlidersHorizontal, LayoutGrid, List as ListIcon, Search, X, ChevronDown, Star } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import API from '../api/axios';
import { PageLoader } from '../components/common/LoadingSpinner';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] = useState({ category: true, price: true, rating: true });

  const location = useLocation();
  const navigate = useNavigate();
  
  // Parse query params
  const searchParams = new URLSearchParams(location.search);
  const currentCategory = searchParams.get('category') || '';
  const currentKeyword = searchParams.get('keyword') || '';
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await API.get('/categories');
        setCategories(data.categories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `/products?page=${page}&limit=12`;
        if (currentCategory) url += `&category=${currentCategory}`;
        if (currentKeyword) url += `&keyword=${currentKeyword}`;
        
        const { data } = await API.get(url);
        
        // Client side filtering for price and rating (since API doesn't seem to support it based on previous files)
        let filteredProducts = data.products;
        if (priceRange[0] > 0 || priceRange[1] < 100000) {
          filteredProducts = filteredProducts.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
        }
        if (minRating > 0) {
          filteredProducts = filteredProducts.filter(p => (p.rating || 0) >= minRating);
        }

        setProducts(filteredProducts);
        setTotalProducts(data.total);
        setTotalPages(Math.ceil(data.total / 12));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    window.scrollTo(0, 0);
  }, [page, currentCategory, currentKeyword, priceRange, minRating]);

  const handleCategoryChange = (catName) => {
    if (catName === currentCategory) {
      navigate('/products');
    } else {
      navigate(`/products?category=${encodeURIComponent(catName)}`);
    }
    setPage(1);
    // On mobile, optionally close filters after selection
    if (window.innerWidth < 1024) setShowFilters(false);
  };

  const clearFilters = () => {
    navigate('/products');
    setPriceRange([0, 100000]);
    setMinRating(0);
    setPage(1);
  };

  const toggleFilterSection = (section) => {
    setIsFilterExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  if (loading && products.length === 0) return <PageLoader />;

  const activeFilterCount = (currentCategory ? 1 : 0) + (currentKeyword ? 1 : 0) + (minRating > 0 ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < 100000 ? 1 : 0);

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-24">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 py-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-slate-900">
                {currentKeyword ? `Search: "${currentKeyword}"` : currentCategory ? currentCategory : 'All Products'}
              </h1>
              <p className="text-slate-500 mt-1">Showing {products.length} of {totalProducts} products</p>
            </div>
            
            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="hidden sm:flex bg-gray-100 rounded-lg p-1 border border-gray-200">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-primary-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <ListIcon className="w-4 h-4" />
                </button>
              </div>
              
              {/* Mobile Filter Toggle */}
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden btn-outline flex items-center gap-2 !py-2 !px-4"
              >
                <Filter className="w-4 h-4" /> Filters 
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-[10px] flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>
          
          {/* Active Filter Chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-gray-100">
              <span className="text-sm text-slate-500 mr-2">Active Filters:</span>
              
              {currentCategory && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium border border-primary-100">
                  {currentCategory}
                  <button onClick={() => navigate('/products')} className="hover:text-primary-900"><X className="w-3.5 h-3.5" /></button>
                </span>
              )}
              
              {currentKeyword && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium border border-primary-100">
                  Search: {currentKeyword}
                  <button onClick={() => navigate('/products')} className="hover:text-primary-900"><X className="w-3.5 h-3.5" /></button>
                </span>
              )}
              
              {(priceRange[0] > 0 || priceRange[1] < 100000) && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium border border-primary-100">
                  ₹{priceRange[0]} - ₹{priceRange[1]}
                  <button onClick={() => setPriceRange([0, 100000])} className="hover:text-primary-900"><X className="w-3.5 h-3.5" /></button>
                </span>
              )}
              
              <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-600 font-medium ml-2 underline underline-offset-2">
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className={`lg:w-1/4 shrink-0 transition-all duration-300 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sticky top-24">
              <div className="flex items-center gap-2 font-display font-bold text-lg mb-6 pb-4 border-b border-gray-100">
                <SlidersHorizontal className="w-5 h-5 text-primary-600" /> Filters
              </div>
              
              {/* Categories */}
              <div className="mb-6">
                <button 
                  onClick={() => toggleFilterSection('category')}
                  className="flex items-center justify-between w-full text-left font-semibold text-slate-800 mb-3"
                >
                  Categories
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isFilterExpanded.category ? 'rotate-180' : ''}`} />
                </button>
                
                {isFilterExpanded.category && (
                  <div className="space-y-2 animate-fade-in-down origin-top">
                    <button
                      onClick={() => handleCategoryChange('')}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!currentCategory ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-gray-50'}`}
                    >
                      All Categories
                    </button>
                    {categories.map((c) => (
                      <button
                        key={c._id}
                        onClick={() => handleCategoryChange(c.name)}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${currentCategory === c.name ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-gray-50'}`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="border-t border-gray-100 my-6"></div>
              
              {/* Price Range */}
              <div className="mb-6">
                <button 
                  onClick={() => toggleFilterSection('price')}
                  className="flex items-center justify-between w-full text-left font-semibold text-slate-800 mb-3"
                >
                  Price Range
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isFilterExpanded.price ? 'rotate-180' : ''}`} />
                </button>
                
                {isFilterExpanded.price && (
                  <div className="space-y-4 pt-2 animate-fade-in-down origin-top">
                    <input 
                      type="range" 
                      min="0" 
                      max="100000" 
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    />
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-center font-mono">
                        ₹{priceRange[0]}
                      </div>
                      <span className="text-gray-400">-</span>
                      <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-center font-mono">
                        ₹{priceRange[1]}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="border-t border-gray-100 my-6"></div>
              
              {/* Rating */}
              <div className="mb-2">
                <button 
                  onClick={() => toggleFilterSection('rating')}
                  className="flex items-center justify-between w-full text-left font-semibold text-slate-800 mb-3"
                >
                  Minimum Rating
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isFilterExpanded.rating ? 'rotate-180' : ''}`} />
                </button>
                
                {isFilterExpanded.rating && (
                  <div className="space-y-2 animate-fade-in-down origin-top">
                    {[4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer group p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
                        <input 
                          type="radio" 
                          name="rating" 
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                          className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}`} />
                          ))}
                          <span className="text-sm text-slate-500 ml-1 group-hover:text-slate-900 transition-colors">& Up</span>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:w-3/4 flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="w-full h-[400px] rounded-2xl bg-white border border-gray-100 p-4 shadow-sm flex flex-col gap-4">
                    <div className="w-full aspect-[4/5] rounded-xl skeleton"></div>
                    <div className="w-24 h-3 skeleton rounded-full mt-2"></div>
                    <div className="w-3/4 h-5 skeleton rounded"></div>
                    <div className="w-1/2 h-4 skeleton rounded mt-auto"></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center flex flex-col items-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No products found</h3>
                <p className="text-slate-500 max-w-md mb-8">We couldn't find anything matching your current filters. Try adjusting them or clear all filters to see more products.</p>
                <button onClick={clearFilters} className="btn-primary">Clear All Filters</button>
              </div>
            ) : (
              <div>
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-1'
                }`}>
                  {products.map((product, idx) => (
                    <div key={product._id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center mt-16 pb-8">
                    <div className="inline-flex bg-white rounded-xl shadow-sm border border-gray-200 p-1">
                      <button
                        onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                        disabled={page === 1}
                        className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                      >
                        Prev
                      </button>
                      
                      <div className="flex items-center px-2 border-x border-gray-100">
                        {[...Array(totalPages)].map((_, i) => {
                          // Simple pagination logic for demo (show all if few, else clip)
                          if (totalPages > 7) {
                            if (i !== 0 && i !== totalPages - 1 && Math.abs(page - (i + 1)) > 1) {
                              if (i === 1 || i === totalPages - 2) return <span key={i} className="px-2 text-gray-400">...</span>;
                              return null;
                            }
                          }
                          
                          return (
                            <button
                              key={i + 1}
                              onClick={() => setPage(i + 1)}
                              className={`w-9 h-9 mx-0.5 rounded-lg text-sm font-medium transition-all ${
                                page === i + 1
                                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/30'
                                  : 'text-slate-600 hover:bg-gray-100'
                              }`}
                            >
                              {i + 1}
                            </button>
                          );
                        })}
                      </div>
                      
                      <button
                        onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={page === totalPages}
                        className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;