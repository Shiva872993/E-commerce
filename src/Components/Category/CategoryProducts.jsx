import React from 'react';
import ProductList from '../products/ProductList';

const CategoryProducts = ({ products, title = 'Products' }) => <section><h1 className="mb-6 text-3xl font-bold">{title}</h1><ProductList products={products} /></section>;
export default CategoryProducts;
