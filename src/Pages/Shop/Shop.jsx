import React, { useMemo, useState } from "react";
import {
  FaChevronRight,
  FaChevronDown,
  FaSlidersH,
  FaArrowLeft,
  FaArrowRight,
  FaTimes
} from "react-icons/fa";

import ProductCard from "../../Components/products/ProductCard";

import {
  NewArrivalsProducts,
  TopSellingProducts
} from "../../data/Products";


const Shop = () => {

  const allProducts = [
    ...NewArrivalsProducts,
    ...TopSellingProducts
  ];

  const [showFilters, setShowFilters] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [selectedSize, setSelectedSize] = useState("Large");

  const [selectedColor, setSelectedColor] = useState("");

  const [minPrice, setMinPrice] = useState(50);

  const [maxPrice, setMaxPrice] = useState(300);

  const [sortBy, setSortBy] = useState("Most Popular");

  const [selectedStyle, setSelectedStyle] = useState("");


  const categories = [
    "T-shirts",
    "Shorts",
    "Shirts",
    "Hoodies",
    "Jeans"
  ];

  const colors = [
    "#00C12B",
    "#F50606",
    "#F5DD06",
    "#F57906",
    "#06CAF5",
    "#063AF5",
    "#7D06F5",
    "#F506A4",
    "#FFFFFF",
    "#000000"
  ];

  const sizes = [
    "XX-Small",
    "X-Small",
    "Small",
    "Medium",
    "Large",
    "X-Large",
    "XX-Large",
    "3X-Large",
    "4X-Large"
  ];

  const styles = [
    "Casual",
    "Formal",
    "Party",
    "Gym"
  ];


  // Category Filtering

  const filteredProducts = useMemo(() => {

    let products = [...allProducts];

    if (selectedCategory !== "All") {

      products = products.filter(product => {

        const name = product.name.toLowerCase();

        if (selectedCategory === "T-shirts") {
          return name.includes("t-shirt");
        }

        if (selectedCategory === "Shirts") {
          return name.includes("shirt") &&
            !name.includes("t-shirt");
        }

        if (selectedCategory === "Jeans") {
          return name.includes("jeans");
        }

        if (selectedCategory === "Shorts") {
          return name.includes("shorts");
        }

        return false;

      });

    }


    // Price Filtering

    products = products.filter(product =>
      product.price >= minPrice &&
      product.price <= maxPrice
    );


    // Sorting

    if (sortBy === "Price: Low to High") {
      products.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "Price: High to Low") {
      products.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "Highest Rating") {
      products.sort((a, b) => b.rating - a.rating);
    }

    return products;

  }, [
    selectedCategory,
    minPrice,
    maxPrice,
    sortBy
  ]);


  return (

    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* Breadcrumb */}

      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">

        <span>Home</span>

        <FaChevronRight size={10} />

        <span className="text-black">
          Casual
        </span>

      </div>


      <div className="flex gap-6">


        {/* FILTER SIDEBAR */}

        <aside className={`
                    fixed lg:static
                    top-0 left-0
                    z-[200]
                    w-[290px] lg:w-[260px]
                    h-screen lg:h-fit
                    overflow-y-auto
                    bg-white
                    border border-gray-200
                    rounded-none lg:rounded-[20px]
                    p-5
                    transition-transform duration-300
                    ${showFilters
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
          }
                `}>


          {/* Filter Heading */}

          <div className="flex justify-between items-center pb-5 border-b">

            <h2 className="text-xl font-bold">
              Filters
            </h2>

            <button
              onClick={() => setShowFilters(false)}
              className="lg:hidden"
            >
              <FaTimes size={20} />
            </button>

            <FaSlidersH className="hidden lg:block text-gray-400" />

          </div>


          {/* Categories */}

          <div className="py-5 border-b">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(
                  selectedCategory === category
                    ? "All"
                    : category
                )}
                className={`w-full flex justify-between items-center py-2 text-sm
                                ${selectedCategory === category
                    ? "text-black font-bold"
                    : "text-gray-500"
                  }`}
              >

                {category}

                <FaChevronRight size={11} />

              </button>

            ))}

          </div>


          {/* Price */}

          <div className="py-5 border-b">

            <h3 className="font-bold mb-5">
              Price
            </h3>

            <input
              type="range"
              min="50"
              max="300"
              value={minPrice}
              onChange={(e) =>
                setMinPrice(
                  Math.min(Number(e.target.value), maxPrice)
                )
              }
              className="w-full accent-black"
            />

            <input
              type="range"
              min="50"
              max="300"
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(
                  Math.max(Number(e.target.value), minPrice)
                )
              }
              className="w-full accent-black mt-2"
            />

            <div className="flex justify-between text-sm font-medium mt-3">

              <span>${minPrice}</span>

              <span>${maxPrice}</span>

            </div>

          </div>


          {/* Colors */}

          <div className="py-5 border-b">

            <h3 className="font-bold mb-5">
              Colors
            </h3>

            <div className="grid grid-cols-5 gap-3">

              {colors.map((color, index) => (

                <button
                  key={index}
                  onClick={() => setSelectedColor(
                    selectedColor === color ? "" : color
                  )}
                  style={{ backgroundColor: color }}
                  className={`w-8 h-8 rounded-full border border-gray-200
                                    ${selectedColor === color
                      ? "ring-2 ring-black ring-offset-2"
                      : ""
                    }`}
                />

              ))}

            </div>

          </div>


          {/* Sizes */}

          <div className="py-5 border-b">

            <h3 className="font-bold mb-5">
              Size
            </h3>

            <div className="flex flex-wrap gap-2">

              {sizes.map((size) => (

                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-full text-xs
                                    ${selectedSize === size
                      ? "bg-black text-white"
                      : "bg-[#F0F0F0] text-gray-500"
                    }`}
                >

                  {size}

                </button>

              ))}

            </div>

          </div>


          {/* Dress Style */}

          <div className="py-5">

            <h3 className="font-bold mb-4">
              Dress Style
            </h3>

            {styles.map((style) => (

              <button
                key={style}
                onClick={() => setSelectedStyle(
                  selectedStyle === style ? "" : style
                )}
                className={`flex justify-between items-center w-full py-2 text-sm
                                ${selectedStyle === style
                    ? "text-black font-bold"
                    : "text-gray-500"
                  }`}
              >

                {style}

                <FaChevronRight size={11} />

              </button>

            ))}

          </div>


          {/* Apply Filter */}

          <button
            onClick={() => setShowFilters(false)}
            className="w-full bg-black text-white rounded-full py-3 text-sm font-medium"
          >

            Apply Filter

          </button>


        </aside>


        {/* MOBILE OVERLAY */}

        {showFilters && (

          <div
            onClick={() => setShowFilters(false)}
            className="fixed inset-0 bg-black/40 z-[150] lg:hidden"
          />

        )}


        {/* PRODUCT SECTION */}

        <div className="flex-1 min-w-0">


          {/* Heading */}

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

            <h1 className="text-2xl sm:text-3xl font-bold">
              Casual
            </h1>


            {/* Sort */}

            <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-500">

              <span className="hidden sm:block">
                Showing 1-{filteredProducts.length} of {allProducts.length} Products
              </span>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-black font-medium outline-none cursor-pointer"
              >

                <option>Most Popular</option>

                <option>Newest</option>

                <option>Price: Low to High</option>

                <option>Price: High to Low</option>

                <option>Highest Rating</option>

              </select>

            </div>

          </div>


          {/* Mobile Filter Button */}

          <button
            onClick={() => setShowFilters(true)}
            className="lg:hidden flex items-center gap-2 bg-[#F0F0F0] px-5 py-3 rounded-full mb-5 text-sm"
          >

            <FaSlidersH />

            Filters

          </button>


          {/* Products Grid */}

          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-x-3 sm:gap-x-5 gap-y-7 sm:gap-y-9">

              {filteredProducts.map((product) => (

                <ProductCard

                  key={product.id}

                  id={product.id}

                  image={product.image}

                  name={product.name}

                  rating={product.rating}

                  price={product.price}

                  oldPrice={product.oldPrice}

                  discount={product.discount}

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


          {/* Pagination */}

          <div className="flex justify-between items-center border-t mt-10 pt-5">

            <button className="flex items-center gap-2 text-sm font-medium">

              <FaArrowLeft size={12} />

              <span className="hidden sm:block">
                Previous
              </span>

            </button>


            <div className="flex gap-2">

              {[1, 2, 3].map((page) => (

                <button
                  key={page}
                  className={`w-8 h-8 rounded-lg text-sm
                                    ${page === 1
                      ? "bg-gray-100 font-bold"
                      : "text-gray-500"
                    }`}
                >

                  {page}

                </button>

              ))}

              <span className="px-2 py-2">
                ...
              </span>

              <button className="text-sm px-2">
                10
              </button>

            </div>


            <button className="flex items-center gap-2 text-sm font-medium">

              <span className="hidden sm:block">
                Next
              </span>

              <FaArrowRight size={12} />

            </button>

          </div>


        </div>

      </div>

    </section>

  );

};

export default Shop;