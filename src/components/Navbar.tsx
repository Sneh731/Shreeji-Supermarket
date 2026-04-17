import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-emerald-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <span className="bg-white text-emerald-600 p-1 rounded-md">SM</span>
              Shreeji SuperMarket
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full py-2 pl-4 pr-10 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-0 top-0 mt-2 mr-3 text-gray-500 hover:text-emerald-600">
                <Search size={20} />
              </button>
            </form>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="hover:text-emerald-200 font-medium transition-colors">Products</Link>
            <Link to="/orders" className="hover:text-emerald-200 font-medium transition-colors">Orders</Link>
            <Link to="/admin" className="hover:text-emerald-200 font-medium transition-colors">Admin</Link>
            
            <Link to="/login" className="flex items-center gap-1 hover:text-emerald-200 transition-colors">
              <User size={20} />
              <span className="font-medium">Login</span>
            </Link>
            
            <Link to="/cart" className="flex items-center gap-1 hover:text-emerald-200 transition-colors relative">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative text-white">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-emerald-200 focus:outline-none"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-emerald-700 pb-4 px-4 shadow-inner">
          <form onSubmit={handleSearch} className="pt-4 pb-2 relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full py-2 pl-4 pr-10 rounded-md text-gray-900 focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="absolute right-0 top-4 mt-2 mr-3 text-gray-500">
              <Search size={20} />
            </button>
          </form>
          <div className="flex flex-col space-y-3 mt-2">
            <Link to="/" className="block py-2 hover:bg-emerald-600 rounded px-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/products" className="block py-2 hover:bg-emerald-600 rounded px-2" onClick={() => setIsMenuOpen(false)}>Products</Link>
            <Link to="/orders" className="block py-2 hover:bg-emerald-600 rounded px-2" onClick={() => setIsMenuOpen(false)}>My Orders</Link>
            <Link to="/admin" className="block py-2 hover:bg-emerald-600 rounded px-2" onClick={() => setIsMenuOpen(false)}>Admin Panel</Link>
            <Link to="/login" className="block py-2 hover:bg-emerald-600 rounded px-2" onClick={() => setIsMenuOpen(false)}>Login / Register</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
