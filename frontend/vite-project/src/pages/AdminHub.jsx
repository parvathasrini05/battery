import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  ShieldCheck, 
  ClipboardCheck, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

const AdminHub = () => {
  // Modules based on the Admin feature list
  const adminModules = [
    { 
      label: 'Inventory and Accessory Control', 
      icon: <Package size={32} />, 
      path: '/admin/inventory', 
      desc: 'Add new products, update stock levels, or delete items.',
      color: 'bg-blue-50 text-blue-600'
    },
    { 
      label: 'Register Warranty', 
      icon: <ShieldCheck size={32} />, 
      path: '/admin/warranty-register', 
      desc: 'Link purchase serial numbers to specific customer accounts.',
      color: 'bg-green-50 text-green-600'
    },
    { 
      label: 'Claim Processing', 
      icon: <ClipboardCheck size={32} />, 
      path: '/admin/claims', 
      desc: 'Approve or Reject pending claims and add remarks.',
      color: 'bg-purple-50 text-purple-600'
    },
    { 
      label: 'Service Queue', 
      icon: <Clock size={32} />, 
      path: '/admin/service-queue', 
      desc: 'View open requests and mark tasks as COMPLETED.',
      color: 'bg-orange-50 text-orange-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Welcome Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">
          Admin <span className="text-yellow-500">Control Hub</span>
        </h1>
        <p className="text-slate-500 font-medium mt-2">
          Select a management module to monitor and update shop operations.
        </p>
      </div>

      {/* Summary Analytics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
          <p className="text-slate-400 text-xs font-bold uppercase mb-1">Total Revenue</p>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">₹ 0.00</h2>
            <TrendingUp className="text-yellow-500" size={24} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl">
          <p className="text-slate-400 text-xs font-bold uppercase mb-1">Low Stock Items</p>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900">0</h2>
            <Package className="text-blue-500" size={24} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl">
          <p className="text-slate-400 text-xs font-bold uppercase mb-1">Pending Services</p>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900">0</h2>
            <Clock className="text-orange-500" size={24} />
          </div>
        </div>

        <div className="bg-white border border-red-100 p-6 rounded-2xl">
          <p className="text-red-500 text-xs font-bold uppercase mb-1">Active Claims</p>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900">0</h2>
            <AlertTriangle className="text-red-500" size={24} />
          </div>
        </div>
      </div>

      {/* Main Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {adminModules.map((module, index) => (
          <Link 
            key={index} 
            to={module.path}
            className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:border-yellow-500 hover:shadow-2xl transition-all duration-300"
          >
            <div className={`w-16 h-16 ${module.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              {module.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{module.label}</h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              {module.desc}
            </p>
            <div className="mt-6 flex items-center gap-2 text-yellow-600 font-bold text-sm group-hover:translate-x-2 transition-transform">
              Open Module <ArrowRight size={16} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminHub;