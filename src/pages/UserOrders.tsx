import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, ChevronRight, ShoppingBag } from 'lucide-react';

// Mock data for user orders
const mockOrders = [
  {
    id: 'ORD-94837',
    date: 'March 14, 2026',
    total: 34.97,
    status: 'Processing',
    items: [
      { id: 7, name: 'Potato Chips', quantity: 2, price: 2.49, image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      { id: 1, name: 'Fresh Apples', quantity: 1, price: 4.99, image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'ORD-82716',
    date: 'March 02, 2026',
    total: 89.50,
    status: 'Delivered',
    items: [
      { id: 3, name: 'Whole Milk', quantity: 2, price: 3.49, image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      { id: 5, name: 'Carrots', quantity: 3, price: 1.99, image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      { id: 8, name: 'Orange Juice', quantity: 1, price: 5.99, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    ]
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Delivered':
      return <CheckCircle className="h-5 w-5 text-emerald-500" />;
    case 'Processing':
      return <Clock className="h-5 w-5 text-amber-500" />;
    case 'Shipped':
      return <Truck className="h-5 w-5 text-blue-500" />;
    default:
      return <Package className="h-5 w-5 text-gray-500" />;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Delivered':
      return 'bg-emerald-100 text-emerald-800';
    case 'Processing':
      return 'bg-amber-100 text-amber-800';
    case 'Shipped':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const UserOrders: React.FC = () => {
  if (mockOrders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <div className="mx-auto w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
            <Package className="h-12 w-12 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">No orders yet</h2>
          <p className="text-gray-500 mb-8">When you place an order, it will appear here.</p>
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
            <ShoppingBag className="h-8 w-8 text-emerald-600" />
            My Orders
          </h1>
          <Link to="/products" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            Continue Shopping &rarr;
          </Link>
        </div>

        <div className="space-y-6">
          {mockOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
                  <div>
                    <p className="font-medium text-gray-500">Order Placed</p>
                    <p className="font-bold text-gray-900">{order.date}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-500">Total</p>
                    <p className="font-bold text-gray-900">${order.total.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-500">Order #</p>
                    <p className="font-bold text-gray-900">{order.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(order.status)}
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <ul className="divide-y divide-gray-100">
                  {order.items.map((item, index) => (
                    <li key={index} className="py-4 first:pt-0 last:pb-0 flex items-center gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover object-center" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link to={`/products/${item.id}`} className="text-base font-bold text-gray-900 hover:text-emerald-600 transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Order Footer */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end">
                <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors flex items-center gap-1">
                  View Invoice <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserOrders;
