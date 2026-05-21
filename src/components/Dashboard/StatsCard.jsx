import React from 'react';

const StatsCard = ({ title, value, icon, color, change }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${color}-100`}>
          <i className={`${icon} text-${color}-600 text-xl`}></i>
        </div>
        <span className={`text-sm ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {change >= 0 ? '+' : ''}{change}%
        </span>
      </div>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      <p className="text-gray-500 text-sm">{title}</p>
    </div>
  );
};

export default StatsCard;