import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../Components/products/ProductCard";
import { NewArrivalsProducts, TopSellingProducts } from "../data/Products";

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = (params.get("q") || "").trim();
  const allProducts = [...NewArrivalsProducts, ...TopSellingProducts];
  const results = query
    ? allProducts.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[55vh]">
      <div className="mb-8">
        <Link to="/" className="text-sm text-gray-500 hover:text-black">Home</Link>
        <h1 className="text-3xl sm:text-4xl font-bold mt-4">SEARCH RESULTS</h1>
        <p className="text-gray-500 mt-2">{query ? `Results for “${query}” — ${results.length} product(s) found` : "Enter a product name in the search box."}</p>
      </div>
      {results.length ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {results.map((product) => <ProductCard key={product.id} {...product} />)}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#F0F0F0] rounded-2xl">
          <h2 className="text-xl font-semibold">No products found</h2>
          <p className="text-gray-500 mt-2">Try searching for T-shirt, Jeans, Shirt or Shorts.</p>
          <Link to="/shop" className="inline-block mt-6 bg-black text-white rounded-full px-8 py-3">Continue Shopping</Link>
        </div>
      )}
    </section>
  );
}
