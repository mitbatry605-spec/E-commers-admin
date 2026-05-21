import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: 'fas fa-chart-line', label: 'Dashboard' },
    { path: '/products', icon: 'fas fa-box', label: 'Products' },
    { path: '/orders', icon: 'fas fa-shopping-cart', label: 'Orders' },
    { path: '/users', icon: 'fas fa-users', label: 'Users' },
  ];

  return (
    <aside className="w-64 bg-white border-r min-h-screen fixed left-0 top-0">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <i className="fas fa-store text-2xl text-[#004d2c]"></i>
          <span className="text-xl font-bold text-[#004d2c]">E.Shop Admin</span>
        </div>
      </div>
      
      <nav className="p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-1 ${
                isActive
                  ? 'bg-green-50 text-green-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`
            }
          >
            <i className={`${item.icon} w-5`}></i>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;