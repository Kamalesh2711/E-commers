import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await API.get('/auth/me');
          setUser(data.user);
        } catch {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = useCallback(async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name}!`);
    return data;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const { data } = await API.post('/auth/register', { name, email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success('Account created successfully!');
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out successfully');
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const { data } = await API.put('/auth/profile', updates);
    setUser(data.user);
    localStorage.setItem('user', JSON.stringify(data.user));
    toast.success('Profile updated!');
    return data;
  }, []);

  const addAddress = useCallback(async (address) => {
    const { data } = await API.post('/auth/address', address);
    setUser(prev => ({ ...prev, addresses: data.addresses }));
    toast.success('Address added!');
    return data;
  }, []);

  const deleteAddress = useCallback(async (id) => {
    const { data } = await API.delete(`/auth/address/${id}`);
    setUser(prev => ({ ...prev, addresses: data.addresses }));
    toast.success('Address removed');
    return data;
  }, []);

  const toggleWishlist = useCallback(async (productId) => {
    const { data } = await API.post(`/auth/wishlist/${productId}`);
    setUser(prev => ({ ...prev, wishlist: data.wishlist }));
    return data;
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await API.get('/auth/me');
      setUser(data.user);
    } catch {
      // silently fail
    }
  }, []);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    addAddress,
    deleteAddress,
    toggleWishlist,
    refreshUser,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
