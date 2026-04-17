import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Check, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import productsData from '../data/products.json';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = productsData.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Product Not Found</h2>
          <p className="text-gray-500 mb-8">The product you are looking for doesn't exist or has been removed.</p>
          <Link to="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-colors">
            <ArrowLeft className="mr-2 h-5 w-5" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val >= 1) {
      setQuantity(val);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li><Link to="/" className="hover:text-emerald-600 transition-colors">Home</Link></li>
            <li><span className="mx-2">/</span></li>
            <li><Link to="/products" className="hover:text-emerald-600 transition-colors">Products</Link></li>
            <li><span className="mx-2">/</span></li>
            <li className="capitalize"><Link to={`/products?category=${product.category}`} className="hover:text-emerald-600 transition-colors">{product.category}</Link></li>
            <li><span className="mx-2">/</span></li>
            <li className="text-gray-900 font-medium truncate" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
            
            {/* Image Gallery */}
            <div className="flex flex-col gap-4">
              <div className="aspect-w-4 aspect-h-3 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden bg-gray-100 border-2 cursor-pointer ${i === 1 ? 'border-emerald-500' : 'border-transparent hover:border-gray-300'}`}>
                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6">
                <div className="flex justify-between items-start">
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                    {product.name}
                  </h1>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800 capitalize">
                    {product.category}
                  </span>
                </div>
                <p className="text-4xl font-black text-gray-900 mt-4">${product.price.toFixed(2)}</p>
              </div>

              <div className="prose prose-sm sm:prose text-gray-500 mb-8">
                <p>{product.description}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              </div>

              <div className="border-t border-gray-200 pt-8 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-900">Quantity</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                    <button 
                      type="button" 
                      className="px-4 py-2 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 transition-colors rounded-l-lg focus:outline-none"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </button>
                    <input 
                      type="number" 
                      className="w-16 text-center py-2 border-x border-gray-300 text-gray-900 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      value={quantity}
                      onChange={handleQuantityChange}
                      min="1"
                    />
                    <button 
                      type="button" 
                      className="px-4 py-2 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 transition-colors rounded-r-lg focus:outline-none"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    <span className="font-medium text-emerald-600">In Stock</span> (Ready to ship)
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button
                  onClick={handleAddToCart}
                  disabled={added}
                  className={`flex-1 flex justify-center items-center px-8 py-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 ${
                    added ? 'bg-green-500 hover:bg-green-600' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {added ? (
                    <><Check className="mr-2 h-6 w-6" /> Added to Cart</>
                  ) : (
                    <><ShoppingCart className="mr-2 h-6 w-6" /> Add to Cart</>
                  )}
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center gap-3 text-gray-600">
                  <Truck className="h-6 w-6 text-emerald-500" />
                  <span className="text-sm font-medium">Free Delivery over $50</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <ShieldCheck className="h-6 w-6 text-emerald-500" />
                  <span className="text-sm font-medium">Secure Checkout</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
