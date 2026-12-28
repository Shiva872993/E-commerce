import React from 'react';

const Input = ({ label, error, className = '', ...props }) => (
  <label className="block w-full">
    {label && <span className="mb-2 block text-sm font-medium text-gray-700">{label}</span>}
    <input {...props} className={`w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/10 ${className}`} />
    {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
  </label>
);

export default Input;
