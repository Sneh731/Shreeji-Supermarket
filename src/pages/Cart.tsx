import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  const shipping = cartTotal > 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08; // 8% tax
  const finalTotal = cartTotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <div className="mx-auto w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="h-12 w-12 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added any items to your cart yet.</p>
          <Link 
            to="/products" 
            className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-900">Items ({cart.length})</h2>
                <button 
                  onClick={clearCart}
                  className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
              
              <ul className="divide-y divide-gray-200">
                {cart.map((item) => (
                  <li key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6 hover:bg-gray-50 transition-colors">
                    <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between w-full">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link to={`/products/${item.id}`} className="text-lg font-bold text-gray-900 hover:text-emerald-600 transition-colors line-clamp-1">
                            {item.name}
                          </Link>
                          <p className="text-sm text-gray-500 mt-1">${item.price.toFixed(2)} each</p>
                        </div>
                        <p className="text-lg font-black text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                          <button 
                            type="button" 
                            className="px-3 py-1 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 transition-colors rounded-l-lg focus:outline-none"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <input 
                            type="number" 
                            className="w-12 text-center py-1 border-x border-gray-300 text-gray-900 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            min="1"
                          />
                          <button 
                            type="button" 
                            className="px-3 py-1 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 transition-colors rounded-r-lg focus:outline-none"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 focus:outline-none"
                          aria-label="Remove item"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              
              <div className="p-6 bg-gray-50 border-t border-gray-200">
                <Link to="/products" className="inline-flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">Order Summary</h2>
              
              <dl className="space-y-4 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-gray-900">${cartTotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="flex items-center">
                    Shipping
                    {shipping === 0 && <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">Free</span>}
                  </dt>
                  <dd className="font-medium text-gray-900">{shipping === 0 ? '$0.00' : `$${shipping.toFixed(2)}`}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Estimated Tax</dt>
                  <dd className="font-medium text-gray-900">${tax.toFixed(2)}</dd>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                  <dt className="text-lg font-bold text-gray-900">Total</dt>
                  <dd className="text-2xl font-black text-emerald-600">${finalTotal.toFixed(2)}</dd>
                </div>
              </dl>

              <Link to="/checkout" className="w-full flex justify-center items-center px-6 py-4 border border-transparent text-lg font-bold rounded-xl shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500">
                Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              
              <div className="mt-6 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                Secure Checkout Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
