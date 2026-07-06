import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ProductCard from '../../components/product/ProductCard';

const WishlistPage = () => {
  const { user } = useAuth();
  
  // Note: Depending on backend, user.wishlist might be populated objects or just IDs.
  // We assume it's populated for the UI, or we would need a fetch call here.
  const wishlistItems = user?.wishlist || [];

  return (
    <div>
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
          <Heart className="w-5 h-5 fill-current" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">My Wishlist</h2>
          <p className="text-sm text-slate-500">Products you've saved for later</p>
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16 bg-gray-50/50 rounded-3xl border border-gray-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 mb-6">
            <Heart className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Your wishlist is empty</h3>
          <p className="text-slate-500 mb-8 max-w-sm">Save items you love so you can easily find them later or share them with friends.</p>
          <Link to="/products" className="btn-primary flex items-center gap-2">Discover Products <ArrowRight className="w-4 h-4" /></Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product, idx) => (
            <div key={typeof product === 'object' ? product._id : product} className="animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              {/* If it's just an ID, we'd need to fetch, for now assume ProductCard handles or it's populated */}
              {typeof product === 'object' ? (
                <ProductCard product={product} />
              ) : (
                <div className="p-4 border border-gray-200 rounded-xl">Product ID: {product} (Needs Populate)</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;