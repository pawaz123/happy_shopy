import React, { useEffect, useState } from 'react';
import { Package, TrendingUp, Users, DollarSign } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import * as api from '../../services/mockDb';
import { Order } from '../../types';

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
    <div className={`p-4 rounded-full ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
      <Icon size={24} className={`text-${color.replace('bg-', 'text-').replace('-100', '-600')}`} />
    </div>
  </div>
);

export const AdminDashboard = () => {
  const { products } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api.getOrders().then(setOrders);
  }, []);

  const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Sales" 
          value={`₹${totalRevenue.toLocaleString()}`} 
          icon={DollarSign} 
          color="bg-green-100 text-green-600" 
        />
        <StatCard 
          title="Total Orders" 
          value={orders.length} 
          icon={TrendingUp} 
          color="bg-blue-100 text-blue-600" 
        />
        <StatCard 
          title="Products" 
          value={products.length} 
          icon={Package} 
          color="bg-orange-100 text-orange-600" 
        />
        <StatCard 
          title="Customers" 
          value="12" // Mock
          icon={Users} 
          color="bg-purple-100 text-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm border-b">
                  <th className="pb-3 font-medium">Order ID</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {orders.slice(0, 5).map(order => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-3 font-medium text-gray-800">#{order.id.slice(-6)}</td>
                    <td className="py-3">₹{order.totalAmount}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-bold">
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                   <tr><td colSpan={4} className="py-4 text-center text-gray-400">No orders yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="font-bold text-lg mb-4 text-red-600">Low Stock Alert</h3>
           <div className="space-y-4">
             {products.filter(p => p.stock < 50).map(p => (
               <div key={p.id} className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gray-50 rounded overflow-hidden">
                   <img src={p.images[0]} className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                   <h4 className="font-medium text-gray-800 line-clamp-1">{p.title}</h4>
                   <div className="w-full bg-gray-100 h-2 rounded-full mt-1">
                     <div 
                        className="bg-red-500 h-2 rounded-full" 
                        style={{ width: `${Math.min(100, (p.stock / 100) * 100)}%` }}
                     ></div>
                   </div>
                 </div>
                 <span className="font-bold text-red-600">{p.stock} left</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};
