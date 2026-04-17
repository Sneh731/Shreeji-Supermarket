import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-emerald-600 text-white p-1 rounded-md text-sm">SM</span>
              SuperMarket
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              Your one-stop shop for fresh groceries, daily essentials, and household items. Quality products delivered to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-emerald-400 transition-colors">Shop All Products</Link></li>
              <li><Link to="/cart" className="hover:text-emerald-400 transition-colors">Your Cart</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">My Account</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products?category=fruits" className="hover:text-emerald-400 transition-colors">Fresh Fruits</Link></li>
              <li><Link to="/products?category=vegetables" className="hover:text-emerald-400 transition-colors">Vegetables</Link></li>
              <li><Link to="/products?category=dairy" className="hover:text-emerald-400 transition-colors">Dairy & Eggs</Link></li>
              <li><Link to="/products?category=snacks" className="hover:text-emerald-400 transition-colors">Snacks & Munchies</Link></li>
              <li><Link to="/products?category=beverages" className="hover:text-emerald-400 transition-colors">Beverages</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                <span>Shreeji Supermarket Ave, Suvarna Bhoomi , Rajkot 360005</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-emerald-500 flex-shrink-0" />
                <span>+91 (978) 557-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-emerald-500 flex-shrink-0" />
                <span>support@Shreejisupermarket.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SuperMarket. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
