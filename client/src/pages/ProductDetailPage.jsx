import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, Share2, Check } from 'lucide-react';
import StarRating from '../components/product/StarRating';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PageLoader } from '../components/common/LoadingSpinner';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { user, toggleWishlist, isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data.product);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <PageLoader />;
  if (!product) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Product Not Found</h2>
      <Link to="/products" className="btn-primary">Back to Products</Link>
    </div>
  );

  const isWishlisted = user?.wishlist?.includes(product._id);
  const originalPrice = product.price * 1.2;
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const images = product.images?.length > 0 
    ? product.images 
    : [`https://placehold.co/800x800/f8fafc/475569?text=${encodeURIComponent(product.name)}`];

  return (
    <div className="bg-white min-h-screen pt-20 pb-24">
      {/* Breadcrumbs */}
      <div className="bg-gray-50/80 border-b border-gray-200 py-3 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-slate-500 gap-2">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary-600 transition-colors">Products</Link>
            <span>/</span>
            {product.category?.name && (
              <>
                <Link to={`/products?category=${product.category.name}`} className="hover:text-primary-600 transition-colors">{product.category.name}</Link>
                <span>/</span>
              </>
            )}
            <span className="text-slate-900 font-medium truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-24 self-start animate-slide-in-left">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto pb-2 md:pb-0 md:w-24 shrink-0 no-scrollbar">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 md:w-full aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImage === idx 
                      ? 'border-primary-500 shadow-md scale-[1.02]' 
                      : 'border-transparent hover:border-primary-300 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover bg-gray-50 mix-blend-multiply" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="relative w-full aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 group">
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                {discount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide shadow-md shadow-red-500/30">
                    {discount}% OFF
                  </span>
                )}
              </div>
              <div className="absolute top-4 right-4 z-20">
                <button 
                  className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-600 hover:text-primary-600 shadow-sm border border-gray-200 transition-transform hover:scale-110"
                  title="Share"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
              
              <img 
                src={images[activeImage]} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-multiply"
              />
            </div>
          </div>

          {/* Right Column: Product Details */}
          <div className="flex flex-col animate-slide-in-right">
            <div className="mb-2">
              <span className="text-sm font-bold text-primary-600 tracking-wider uppercase mb-2 block">
                {product.brand}
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 leading-tight mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                  <StarRating rating={product.rating || 0} size={16} />
                  <span className="text-sm font-bold text-slate-900">{product.rating || 0}</span>
                </div>
                <a href="#reviews" className="text-sm text-slate-500 hover:text-primary-600 underline underline-offset-4">
                  {product.numReviews} Reviews
                </a>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-display font-bold text-slate-900 tracking-tight">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {discount > 0 && (
                  <span className="text-xl text-slate-400 line-through decoration-slate-400/50 mb-1">
                    ₹{originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <p className="text-sm text-emerald-600 font-medium">Inclusive of all taxes</p>
            </div>

            <div className="mb-8 prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p>{product.description}</p>
            </div>

            {/* Stock Indicator */}
            <div className="mb-8">
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-slate-700">Availability</span>
                {product.stock > 10 ? (
                  <span className="text-emerald-600">In Stock</span>
                ) : product.stock > 0 ? (
                  <span className="text-amber-500">Only {product.stock} left</span>
                ) : (
                  <span className="text-red-500">Out of Stock</span>
                )}
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    product.stock > 10 ? 'bg-emerald-500 w-full' : 
                    product.stock > 0 ? `bg-amber-500 w-[${(product.stock/10)*100}%]` : 
                    'bg-red-500 w-0'
                  }`}
                  style={{ width: product.stock > 10 ? '100%' : product.stock > 0 ? `${(product.stock/10)*100}%` : '0%' }}
                ></div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-10 border-b border-gray-200">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-1 shrink-0 w-full sm:w-36">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                  disabled={quantity <= 1}
                >-</button>
                <span className="font-semibold text-slate-900 w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                  disabled={quantity >= product.stock}
                >+</button>
              </div>

              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 flex items-center justify-center gap-2 rounded-2xl font-bold text-lg transition-all duration-300 relative overflow-hidden ${
                  product.stock === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : addedToCart 
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'btn-glow'
                }`}
              >
                {addedToCart ? (
                  <><Check className="w-5 h-5 animate-scale-in" /> Added to Cart</>
                ) : (
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
                )}
              </button>

              <button 
                onClick={() => {
                  if(!isAuthenticated) return;
                  toggleWishlist(product._id);
                }}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 shrink-0 ${
                  isWishlisted
                    ? 'bg-red-50 border-red-200 text-red-500 shadow-sm shadow-red-500/20'
                    : 'bg-white border-gray-200 text-slate-400 hover:border-primary-300 hover:text-primary-500 hover:bg-primary-50'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-red-500' : ''}`} />
              </button>
            </div>

            {/* Trust Indicators Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <Truck className="w-6 h-6 text-primary-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Free Delivery</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Enter postal code for Delivery Availability</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <RotateCcw className="w-6 h-6 text-primary-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Return Delivery</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Free 30 Days Delivery Returns.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 col-span-2">
                <ShieldCheck className="w-6 h-6 text-primary-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">1 Year Warranty</h4>
                  <p className="text-xs text-slate-500 mt-0.5">All products come with manufacturer warranty.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;