import React from 'react';
import { Package, ShoppingBag, Users, DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';
import productsData from '../data/products.json';

const AdminDashboard: React.FC = () => {
  const stats = [
    { name: 'Total Products', value: productsData.length.toString(), icon: <Package size={24} />, change: '+12%', changeType: 'positive' },
    { name: 'Total Orders', value: '1,245', icon: <ShoppingBag size={24} />, change: '+5.4%', changeType: 'positive' },
    { name: 'Total Users', value: '8,549', icon: <Users size={24} />, change: '+18.2%', changeType: 'positive' },
    { name: 'Total Revenue', value: '$45,231.89', icon: <DollarSign size={24} />, change: '+4.3%', changeType: 'positive' },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', date: '2023-10-25', total: '$124.50', status: 'Delivered' },
    { id: 'ORD-002', customer: 'Jane Smith', date: '2023-10-24', total: '$89.99', status: 'Pending' },
    { id: 'ORD-003', customer: 'Robert Johnson', date: '2023-10-24', total: '$210.00', status: 'Processing' },
    { id: 'ORD-004', customer: 'Emily Davis', date: '2023-10-23', total: '$45.20', status: 'Delivered' },
    { id: 'ORD-005', customer: 'Michael Wilson', date: '2023-10-22', total: '$312.75', status: 'Cancelled' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-gray-500">Welcome back, here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                {stat.icon}
              </div>
              <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                <TrendingUp size={14} className="mr-1" />
                {stat.change}
              </div>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.name}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
            <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center">
              View All <ArrowUpRight size={16} className="ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 
                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-800' : 
                        'bg-red-100 text-red-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-900">Top Selling Products</h3>
          </div>
          <ul className="divide-y divide-gray-200">
            {productsData.slice(0, 5).map((product) => (
              <li key={product.id} className="px-6 py-4 flex items-center hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 h-12 w-12 rounded-lg overflow-hidden border border-gray-200">
                  <img className="h-12 w-12 object-cover" src={product.image} alt={product.name} />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</p>
                  <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
                </div>
                <div className="ml-2 text-sm font-semibold text-emerald-600">
                  {Math.floor(Math.random() * 500) + 50} sales
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
