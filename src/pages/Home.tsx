import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

const Home: React.FC = () => {
  const featuredProducts = productsData.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-emerald-700 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Supermarket aisle" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Fresh Groceries Delivered to Your Door
            </h1>
            <p className="text-lg md:text-xl text-emerald-100 mb-8 max-w-xl">
              Shop from thousands of fresh products, daily essentials, and household items. Quality guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/products" 
                className="inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-emerald-700 bg-white hover:bg-emerald-50 md:text-lg transition-colors"
              >
                Shop Now
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <Truck size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Free Delivery</h3>
              <p className="text-gray-500">On all orders over $50. Fast and reliable delivery to your doorstep.</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">100% Secure Payment</h3>
              <p className="text-gray-500">Your payment information is safe with our secure checkout process.</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-500">Our customer support team is always here to help you with any issues.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Shop by Category</h2>
              <p className="mt-2 text-gray-500">Find everything you need quickly and easily.</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center text-emerald-600 hover:text-emerald-700 font-medium">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: 'Fruits', img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', path: 'fruits' },
              { name: 'Vegetables', img: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', path: 'vegetables' },
              { name: 'Dairy', img: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', path: 'dairy' },
              { name: 'Snacks', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', path: 'snacks' },
            ].map((category) => (
              <Link 
                key={category.name} 
                to={`/products?category=${category.path}`}
                className="group relative rounded-2xl overflow-hidden aspect-w-1 aspect-h-1"
              >
                <img 
                  src={category.img} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-xl font-bold text-white tracking-wide">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Featured Products</h2>
              <p className="mt-2 text-gray-500">Handpicked fresh items for you.</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center text-emerald-600 hover:text-emerald-700 font-medium">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-100 rounded-3xl overflow-hidden relative shadow-sm border border-emerald-200">
            <div className="absolute inset-0 z-0 opacity-10">
              <svg className="h-full w-full" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polygon points="0,100 100,0 100,100" />
              </svg>
            </div>
            <div className="relative z-10 px-6 py-12 md:py-16 md:px-12 flex flex-col md:flex-row items-center justify-between">
              <div className="mb-8 md:mb-0 md:max-w-lg text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-900 mb-4">
                  Get 20% Off Your First Order!
                </h2>
                <p className="text-lg text-emerald-800 mb-6">
                  Use code <span className="font-mono font-bold bg-white px-2 py-1 rounded text-emerald-600">FRESH20</span> at checkout. Valid for new customers only.
                </p>
                <Link 
                  to="/products" 
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
              <div className="w-full md:w-1/3">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Fresh produce" 
                  className="rounded-2xl shadow-lg border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
