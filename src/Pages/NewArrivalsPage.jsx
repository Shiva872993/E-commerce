import React, { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../Components/products/ProductCard";
import { NewArrivalsProducts } from "../data/Products";
import { FaChevronRight } from "react-icons/fa";

const NewArrivalsPage = () => {

    const [sortBy, setSortBy] = useState("Newest");

    const sortedProducts = [...NewArrivalsProducts];

    if (sortBy === "Price: Low to High") {
        sortedProducts.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "Price: High to Low") {
        sortedProducts.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "Highest Rating") {
        sortedProducts.sort((a, b) => b.rating - a.rating);
    }

    return (
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                <Link to="/" className="hover:text-black">Home</Link>
                <FaChevronRight size={10} />
                <span className="text-black">New Arrivals</span>
            </div>

            {/* Heading */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

                <div>
                    <h1 className="font-integral font-bold text-3xl sm:text-4xl">
                        NEW ARRIVALS
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Discover our latest collection.
                    </p>
                </div>

                {/* Sorting */}
                <div className="flex items-center gap-2">

                    <span className="text-sm text-gray-500">
                        Sort by:
                    </span>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border border-gray-200 rounded-full px-4 py-2 text-sm outline-none"
                    >
                        <option value="Newest">Newest</option>
                        <option value="Price: Low to High">Price: Low to High</option>
                        <option value="Price: High to Low">Price: High to Low</option>
                        <option value="Highest Rating">Highest Rating</option>
                    </select>

                </div>

            </div>

            {/* Products Count */}
            <p className="text-sm text-gray-500 mb-5">
                Showing {sortedProducts.length} products
            </p>

            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">

                {sortedProducts.map((item) => (

                    <ProductCard
                        key={item.id}
                        id={item.id}
                        name={item.name}
                        image={item.image}
                        price={item.price}
                        oldPrice={item.oldPrice}
                        discount={item.discount}
                        rating={item.rating}
                    />

                ))}

            </div>

        </section>
    );
};

export default NewArrivalsPage;