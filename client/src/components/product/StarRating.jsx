import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, size = 16 }) => {
  const roundedRating = Math.round(rating * 10) / 10;
  
  return (
    <div className="flex items-center gap-0.5" title={`${roundedRating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const isFull = star <= Math.floor(rating);
        const isHalf = !isFull && star === Math.ceil(rating) && rating % 1 >= 0.25;
        
        return (
          <div key={star} className="relative transition-transform hover:scale-110">
            {/* Background empty star */}
            <Star 
              size={size} 
              className="text-gray-200 stroke-[1.5]" 
              fill="currentColor"
            />
            
            {/* Foreground filled/half star overlay */}
            {(isFull || isHalf) && (
              <div 
                className="absolute inset-0 overflow-hidden text-amber-400"
                style={{ width: isFull ? '100%' : `${(rating % 1) * 100}%` }}
              >
                <Star 
                  size={size} 
                  className="stroke-[1.5] drop-shadow-[0_0_2px_rgba(251,191,36,0.5)]" 
                  fill="currentColor" 
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StarRating;