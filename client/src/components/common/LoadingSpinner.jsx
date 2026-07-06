export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
        <div className="absolute inset-0 rounded-full border-4 border-primary-600 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse"></span>
        </div>
      </div>
    </div>
  );
};

export const PageLoader = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 animate-fade-in">
      <div className="relative">
        <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center shadow-inner relative overflow-hidden">
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-400/20 to-indigo-500/20 animate-pulse-soft"></div>
          
          {/* Brand Icon */}
          <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 animate-bounce-soft">
            <span className="text-white font-display font-bold text-2xl relative z-10">S</span>
          </div>
        </div>
        
        {/* Orbital rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-primary-100 border-dashed rounded-full animate-[spin_10s_linear_infinite]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border-2 border-indigo-100 border-dotted rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-lg font-display font-bold text-slate-800">Loading StoreHub</h3>
        <p className="text-sm text-slate-500 animate-pulse">Curating premium products for you...</p>
      </div>
    </div>
  );
};
