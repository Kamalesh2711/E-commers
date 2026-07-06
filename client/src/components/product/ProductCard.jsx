import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import StarRating from './StarRating';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { user, toggleWishlist, isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const isWishlisted = user?.wishlist?.includes(product._id);
  
  // Calculate discount percentage if any
  const originalPrice = product.price * 1.2; // Mock original price for demo
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    toggleWishlist(product._id);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="group relative w-full rounded-2xl bg-white shadow-sm border border-gray-100/80 transition-all duration-500 hover:shadow-xl hover:shadow-gray-200/40 hover:-translate-y-1 overflow-hidden">
      
      {/* Badges */}
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
        {discount > 0 && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide shadow-sm shadow-red-500/30">
            {discount}% OFF
          </span>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide shadow-sm shadow-amber-500/30">
            Only {product.stock} Left
          </span>
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
        <button 
          onClick={handleWishlist}
          className={`w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-md shadow-sm transition-all duration-200 hover:scale-110 active:scale-95 ${
            isWishlisted 
              ? 'bg-red-50 text-red-500 border border-red-100' 
              : 'bg-white/80 text-slate-600 hover:text-red-500 hover:bg-white border border-gray-100'
          }`}
          title="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
        </button>
        <Link 
          to={`/product/${product._id}`}
          className="w-9 h-9 rounded-xl bg-white/80 backdrop-blur-md text-slate-600 border border-gray-100 flex items-center justify-center shadow-sm hover:text-primary-600 hover:bg-white hover:scale-110 active:scale-95 transition-all duration-200"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </Link>
      </div>

      <Link to={`/product/${product._id}`} className="block relative aspect-[4/5] bg-gray-50 overflow-hidden">
        {/* Shimmer loading background for the image */}
        <div className="absolute inset-0 skeleton"></div>
        
        <img 
          src={product.images?.[0] || `https://placehold.co/400x500/f8fafc/475569?text=${encodeURIComponent(product.name)}`} 
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-700 group-hover:scale-110 mix-blend-multiply"
          loading="lazy"
        />
        
        {/* Image gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
      </Link>

      <div className="p-4 md:p-5 flex flex-col relative bg-white z-20">
        {/* Category Pill */}
        <div className="text-[10px] font-bold uppercase tracking-wider text-primary-600 mb-1.5 opacity-80">
          {product.category?.name || 'Uncategorized'}
        </div>

        <Link to={`/product/${product._id}`} className="block">
          <h3 className="font-display font-semibold text-slate-900 line-clamp-1 mb-2 group-hover:text-primary-600 transition-colors text-base md:text-lg">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating || 0} size={14} />
          <span className="text-xs text-slate-400 font-medium">({product.numReviews || 0})</span>
        </div>
        
        <div className="mt-auto flex items-end justify-between pt-1">
          <div className="flex flex-col">
            {discount > 0 && (
              <span className="text-xs text-slate-400 line-through decoration-slate-400/50 mb-0.5">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            <span className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 active:scale-95 ${
              product.stock === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-slate-900 text-white hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/30 group-hover:scale-105'
            }`}
            title={product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Hover bottom gradient border */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-indigo-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    </div>
  );
};

export default ProductCard;