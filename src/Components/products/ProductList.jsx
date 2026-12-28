import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products = [], emptyMessage = 'No products found.', className = '' }) => {
  if (!products.length) return <p className="col-span-full rounded-2xl bg-gray-50 p-8 text-center text-gray-500">{emptyMessage}</p>;
  return <div className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 ${className}`}>{products.map(product => <ProductCard key={product.id} {...product} />)}</div>;
};
export default ProductList;
