import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

const Layout = () => {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50/50">
      <Toaster 
        position="top-right" 
        toastOptions={{
          className: 'glass !bg-white/80 !text-slate-800 !border-gray-200 !shadow-xl !shadow-gray-200/50 !rounded-xl !backdrop-blur-xl',
          duration: 4000,
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Navbar />
      <main className="flex-grow animate-fade-in relative z-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
