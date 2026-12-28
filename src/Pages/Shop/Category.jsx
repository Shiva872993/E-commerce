import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../../Components/products/ProductCard';

import {
    NewArrivalsProducts,
    TopSellingProducts
} from '../../data/Products';

import { FaSlidersH } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';

const Category = () => {

    const { categoryName } = useParams();

    const [showFilters, setShowFilters] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedSize, setSelectedSize] = useState('All');
    const [selectedColor, setSelectedColor] = useState('All');
    const [maxPrice, setMaxPrice] = useState(300);
    const [sortBy, setSortBy] = useState('Recommended');
    const [currentPage, setCurrentPage] = useState(1);

    const allProducts = [
        ...NewArrivalsProducts,
        ...TopSellingProducts
    ];

    const categories = [
        'All',
        'T-Shirts',
        'Shirts',
        'Jeans',
        'Shorts'
    ];

    const sizes = [
        'Small',
        'Medium',
        'Large',
        'X-Large',
        'XX-Large'
    ];

    const colors = [
        { name: 'Green', value: '#314F4A' },
        { name: 'Red', value: '#D93636' },
        { name: 'Yellow', value: '#F5D34E' },
        { name: 'Orange', value: '#F5792D' },
        { name: 'Blue', value: '#3549A1' },
        { name: 'Purple', value: '#7D3C98' },
        { name: 'Pink', value: '#F3A6C8' },
        { name: 'White', value: '#FFFFFF' },
        { name: 'Black', value: '#000000' }
    ];

    const categoryTitle = categoryName
        ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1)
        : 'All Products';

    // FILTER AND SORT PRODUCTS

    const filteredProducts = useMemo(() => {

        let products = [...allProducts];

        if (selectedCategory !== 'All') {

            const search = selectedCategory.toLowerCase();

            products = products.filter(product =>
                product.name.toLowerCase().includes(
                    search.replace('t-shirts', 't-shirt')
                )
            );
        }

        products = products.filter(
            product => product.price <= maxPrice
        );

        if (sortBy === 'Price: Low to High') {
            products.sort((a, b) => a.price - b.price);
        }

        if (sortBy === 'Price: High to Low') {
            products.sort((a, b) => b.price - a.price);
        }

        if (sortBy === 'Highest Rating') {
            products.sort((a, b) => b.rating - a.rating);
        }

        return products;

    }, [selectedCategory, maxPrice, sortBy]);

    // PAGINATION

    const productsPerPage = 6;

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const currentProducts = filteredProducts.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    // RESET FILTERS

    const resetFilters = () => {

        setSelectedCategory('All');
        setSelectedSize('All');
        setSelectedColor('All');
        setMaxPrice(300);
        setCurrentPage(1);

    };

    // SIDEBAR

    const sidebar = (

        <div className="space-y-6">

            <div className="flex justify-between items-center">

                <h2 className="font-bold text-xl">
                    Filters
                </h2>

                <FaSlidersH className="text-gray-400" />

            </div>

            <hr />

            {/* CATEGORIES */}

            <div>

                <h3 className="font-semibold mb-4">
                    Categories
                </h3>

                {categories.map(category => (

                    <button
                        key={category}
                        onClick={() => {
                            setSelectedCategory(category);
                            setCurrentPage(1);
                        }}
                        className={`block w-full text-left py-2 text-sm ${selectedCategory === category
                                ? 'font-bold text-black'
                                : 'text-gray-500'
                            }`}
                    >
                        {category}
                    </button>

                ))}

            </div>

            <hr />

            {/* PRICE FILTER */}

            <div>

                <div className="flex justify-between mb-4">

                    <h3 className="font-semibold">
                        Price
                    </h3>

                    <span className="text-sm">
                        ${maxPrice}
                    </span>

                </div>

                <input
                    type="range"
                    min="50"
                    max="300"
                    value={maxPrice}
                    onChange={e => {
                        setMaxPrice(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    className="w-full accent-black"
                />

                <div className="flex justify-between text-xs text-gray-500">

                    <span>$50</span>
                    <span>$300</span>

                </div>

            </div>

            <hr />

            {/* COLORS */}

            <div>

                <h3 className="font-semibold mb-4">
                    Colors
                </h3>

                <div className="flex flex-wrap gap-3">

                    {colors.map(color => (

                        <button
                            key={color.name}
                            title={color.name}
                            onClick={() => setSelectedColor(color.name)}
                            style={{
                                backgroundColor: color.value
                            }}
                            className={`w-8 h-8 rounded-full border ${selectedColor === color.name
                                    ? 'ring-2 ring-black ring-offset-2'
                                    : 'border-gray-300'
                                }`}
                        />

                    ))}

                </div>

                {selectedColor !== 'All' && (

                    <button
                        onClick={() => setSelectedColor('All')}
                        className="text-xs underline mt-3"
                    >
                        Clear color
                    </button>

                )}

            </div>

            <hr />

            {/* SIZE */}

            <div>

                <h3 className="font-semibold mb-4">
                    Size
                </h3>

                <div className="flex flex-wrap gap-2">

                    {sizes.map(size => (

                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`rounded-full px-4 py-2 text-xs ${selectedSize === size
                                    ? 'bg-black text-white'
                                    : 'bg-[#F0F0F0] text-gray-600'
                                }`}
                        >
                            {size}
                        </button>

                    ))}

                </div>

            </div>

            <hr />

            {/* RESET */}

            <button
                onClick={resetFilters}
                className="w-full bg-black text-white py-3 rounded-full text-sm"
            >
                Reset Filters
            </button>

        </div>
    );

    return (

        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {/* BREADCRUMB */}

            <div className="text-sm text-gray-500 mb-6">

                <Link to="/" className="hover:text-black">
                    Home
                </Link>

                <span className="mx-2">›</span>

                <Link to="/shop" className="hover:text-black">
                    Shop
                </Link>

                <span className="mx-2">›</span>

                <span className="text-black">
                    {categoryTitle}
                </span>

            </div>

            <div className="flex gap-7">

                {/* DESKTOP SIDEBAR */}

                <aside className="hidden lg:block w-[260px] shrink-0 border border-gray-200 rounded-2xl p-5 h-fit relative z-0 bg-white">

                    {sidebar}

                </aside>

                {/* PRODUCTS SECTION */}

                <div className="flex-1 min-w-0">

                    <div className="flex justify-between items-center gap-3 mb-6">

                        <div>

                            <h1 className="text-2xl sm:text-3xl font-bold">
                                {categoryTitle}
                            </h1>

                            <p className="text-gray-500 text-xs sm:text-sm mt-1">
                                Showing {filteredProducts.length} products
                            </p>

                        </div>

                        <div className="flex gap-2">

                            {/* MOBILE FILTER BUTTON */}

                            <button
                                onClick={() => setShowFilters(true)}
                                className="lg:hidden bg-[#F0F0F0] p-3 rounded-full"
                            >
                                <FaSlidersH />
                            </button>

                            {/* SORTING */}

                            <select
                                value={sortBy}
                                onChange={e => {
                                    setSortBy(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="bg-[#F0F0F0] rounded-full px-3 py-3 text-xs sm:text-sm outline-none"
                            >

                                <option>Recommended</option>

                                <option>
                                    Price: Low to High
                                </option>

                                <option>
                                    Price: High to Low
                                </option>

                                <option>
                                    Highest Rating
                                </option>

                            </select>

                        </div>

                    </div>

                    {/* PRODUCT GRID */}

                    {currentProducts.length > 0 ? (

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">

                            {currentProducts.map(product => (

                                <ProductCard
                                    key={product.id}
                                    {...product}
                                />

                            ))}

                        </div>

                    ) : (

                        <div className="text-center py-20">

                            <h2 className="text-xl font-bold">
                                No Products Found
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Try changing your filters.
                            </p>

                        </div>

                    )}

                    {/* PAGINATION */}

                    {totalPages > 1 && (

                        <div className="flex justify-center items-center gap-2 mt-10">

                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="border rounded-full px-4 py-2 text-sm disabled:opacity-40"
                            >
                                Previous
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, i) => (

                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`w-9 h-9 rounded-full text-sm ${currentPage === i + 1
                                                ? 'bg-black text-white'
                                                : 'bg-gray-100'
                                            }`}
                                    >
                                        {i + 1}
                                    </button>

                                )
                            )}

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="border rounded-full px-4 py-2 text-sm disabled:opacity-40"
                            >
                                Next
                            </button>

                        </div>

                    )}

                </div>

            </div>

            {/* MOBILE FILTER DRAWER */}

            {showFilters && (

                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setShowFilters(false)}
                >

                    <div
                        className="absolute right-0 top-0 h-full w-[85%] max-w-[350px] overflow-y-auto bg-white p-5"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="flex justify-end mb-5">

                            <button
                                onClick={() => setShowFilters(false)}
                            >
                                <IoClose size={25} />
                            </button>

                        </div>

                        {sidebar}

                        <button
                            onClick={() => setShowFilters(false)}
                            className="w-full bg-black text-white rounded-full py-3 mt-5"
                        >
                            Apply Filters
                        </button>

                    </div>

                </div>

            )}

        </section>

    );

};

export default Category;