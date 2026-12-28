import React from 'react';

const CategoryFilter = ({ categories = [], selected = 'All', onChange }) => (
  <div className="space-y-2">{categories.map(category => <button key={category} onClick={() => onChange(category)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${selected === category ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{category}</button>)}</div>
);
export default CategoryFilter;
