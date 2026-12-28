import React from 'react';
import CategoryFilter from './CategoryFilter';

const CategorySidebar = ({ categories, selected, onCategoryChange, maxPrice, onPriceChange, onReset }) => (
  <aside className="space-y-5 rounded-2xl border border-gray-200 p-5">
    <div className="flex items-center justify-between"><h2 className="text-lg font-bold">Filters</h2><button onClick={onReset} className="text-sm text-gray-500 underline">Reset</button></div>
    <div><h3 className="mb-3 font-semibold">Categories</h3><CategoryFilter categories={categories} selected={selected} onChange={onCategoryChange} /></div>
    <hr className="border-gray-100" />
    <div><div className="mb-3 flex justify-between"><h3 className="font-semibold">Maximum price</h3><span className="text-sm">${maxPrice}</span></div><input aria-label="Maximum price" type="range" min="50" max="300" step="10" value={maxPrice} onChange={e => onPriceChange(Number(e.target.value))} className="w-full accent-black" /></div>
  </aside>
);
export default CategorySidebar;
