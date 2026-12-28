import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { FiMinus, FiPlus } from 'react-icons/fi'
import { FaStar, FaCheckCircle, FaSlidersH, FaEllipsisH } from 'react-icons/fa'
import Products from '../../data/Products'
import { usecart } from '../../Context/CartContext'
import ProductCard from '../../Components/products/ProductCard'

const ProductDetails = () => {

    // Cart Context
    const { addToCart, addRecentlyViewed, recentlyViewed } = usecart()

    const navigate = useNavigate()

    const { id } = useParams()

    // Product Data
    const product = Products.find(
        (item) => String(item.id) === String(id)
    )

    useEffect(() => {
        if (product) addRecentlyViewed(product);
    }, [product?.id]);

    // States
    const [selectedImage, setSelectedImage] = useState(0)
    const [selectedColor, setSelectedColor] = useState(0)
    const [selectedSize, setSelectedSize] = useState('Large')
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState('Rating & Reviews')
    const [sortBy, setSortBy] = useState('Latest')
    const [showAllReviews, setShowAllReviews] = useState(false)
    const [reviewOpen, setReviewOpen] = useState(false)
    const [reviewName, setReviewName] = useState('')
    const [reviewText, setReviewText] = useState('')
    const [reviewRating, setReviewRating] = useState(5)
    const [userReviews, setUserReviews] = useState(() => JSON.parse(localStorage.getItem(`shopco-reviews-${id}`) || '[]'))

    // Colors
    const colors = [
        { name: 'Olive', color: '#55563B' },
        { name: 'Green', color: '#315C50' },
        { name: 'Navy', color: '#30304E' }
    ]

    // Sizes
    const sizes = ['Small', 'Medium', 'Large', 'X-Large']

    // Reviews
    const reviews = [
        {
            name: 'Samantha D.',
            rating: 5,
            date: 'August 14, 2023',
            text: "I absolutely love this T-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt!"
        },
        {
            name: 'Alex M.',
            rating: 5,
            date: 'August 15, 2023',
            text: "The T-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UX designer myself, I appreciate the attention to detail."
        },
        {
            name: 'Ethan R.',
            rating: 4,
            date: 'August 16, 2023',
            text: "This T-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect."
        },
        {
            name: 'Olivia P.',
            rating: 5,
            date: 'August 17, 2023',
            text: "As a UI/UX enthusiast, I value simplicity and functionality. This T-shirt not only represents those principles, but also feels great to wear."
        },
        {
            name: 'Liam K.',
            rating: 4,
            date: 'August 18, 2023',
            text: "This T-shirt is a statement of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill."
        },
        {
            name: 'Ava H.',
            rating: 5,
            date: 'August 19, 2023',
            text: "I'm just wearing a T-shirt! It's a winning piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter!"
        },
        {
            name: 'Noah B.',
            rating: 5,
            date: 'August 20, 2023',
            text: "Amazing quality and a very comfortable fit. I really love the design and would definitely recommend it."
        },
        {
            name: 'Mia T.',
            rating: 4,
            date: 'August 21, 2023',
            text: "The material is soft and the overall look is great. Very happy with this purchase."
        }
    ]

    // Product Not Found
    if (!product) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">
                        Product Not Found
                    </h2>

                    <Link
                        to="/shop"
                        className="inline-block mt-5 bg-black text-white px-7 py-3 rounded-full"
                    >
                        Back to Shopping
                    </Link>
                </div>
            </div>
        )
    }

    // Product Images
    const images = product.images?.length
        ? product.images
        : [product.image]

    // Add To Cart
    const handleAddToCart = () => {

        addToCart({
            ...product,
            cartKey: `${product.id}-${selectedSize}-${colors[selectedColor].name}`,
            selectedSize,
            selectedColor: colors[selectedColor].name,
            quantity
        })

        navigate('/CartPages')
    }

    // Related Products
    const relatedProducts = Products
        .filter(item => String(item.id) !== String(product.id))
        .slice(0, 4)

    // Reviews Sorting
    const allReviews = [...userReviews, ...reviews].sort((a, b) => {
        if (sortBy === 'Highest') return b.rating - a.rating;
        if (sortBy === 'Oldest') return new Date(a.date) - new Date(b.date);
        return new Date(b.date) - new Date(a.date);
    });
    const displayedReviews = showAllReviews ? allReviews : allReviews.slice(0, 6);
    const submitReview = (event) => {
        event.preventDefault();
        const next = [{ name: reviewName.trim(), rating: reviewRating, date: new Date().toLocaleDateString(), text: reviewText.trim() }, ...userReviews];
        setUserReviews(next);
        localStorage.setItem(`shopco-reviews-${id}`, JSON.stringify(next));
        setReviewName(''); setReviewText(''); setReviewRating(5); setReviewOpen(false); setShowAllReviews(true);
    };

    const renderStars = (rating) => {
        return (
            <div className="flex items-center gap-[3px] text-[#FFC633]">
                {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                        key={star}
                        size={13}
                        className={star <= rating ? 'text-[#FFC633]' : 'text-gray-300'}
                    />
                ))}
            </div>
        )
    }

    return (

        <section className="w-full bg-white px-4 sm:px-6 lg:px-10 xl:px-[100px] pb-16">

            {/* Breadcrumb */}

            <div className="border-t border-gray-200 py-5">

                <div className="flex items-center gap-2 text-[11px] sm:text-sm text-gray-500">

                    <Link to="/" className="hover:text-black">
                        Home
                    </Link>

                    <span>›</span>

                    <Link to="/shop" className="hover:text-black">
                        Shop
                    </Link>

                    <span>›</span>

                    <span>Men</span>

                    <span>›</span>

                    <span className="text-black">
                        T-shirts
                    </span>

                </div>

            </div>


            {/* PRODUCT DETAILS - EXISTING SECTION */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-10">

                {/* LEFT SIDE - PRODUCT IMAGES */}

                <div className="grid grid-cols-[75px_1fr] sm:grid-cols-[100px_1fr] gap-3 sm:gap-4 h-fit">

                    {/* Small Images */}

                    <div className="flex flex-col gap-3">

                        {images.slice(0, 3).map((image, index) => (

                            <button
                                key={index}
                                onClick={() => setSelectedImage(index)}
                                className={`w-full aspect-square rounded-xl overflow-hidden bg-[#F0EEED] border-2 transition ${
                                    selectedImage === index
                                        ? 'border-black'
                                        : 'border-transparent'
                                }`}
                            >

                                <img
                                    src={image}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                />

                            </button>

                        ))}

                    </div>


                    {/* Main Image */}

                    <div className="w-full aspect-[0.95/1] bg-[#F0EEED] rounded-xl overflow-hidden">

                        <img
                            src={images[selectedImage]}
                            alt={product.name}
                            className="w-full h-full object-contain"
                        />

                    </div>

                </div>


                {/* RIGHT SIDE - PRODUCT INFORMATION */}

                <div className="w-full">

                    {/* Product Name */}

                    <h1 className="font-integral font-bold text-[25px] sm:text-[30px] lg:text-[36px] leading-tight uppercase">
                        {product.name}
                    </h1>


                    {/* Rating */}

                    <div className="flex items-center gap-2 mt-2">

                        <div className="flex gap-[2px] text-[#FFC633]">

                            {[1, 2, 3, 4, 5].map((star) => (

                                <FaStar
                                    key={star}
                                    size={17}
                                />

                            ))}

                        </div>

                        <span className="text-xs text-gray-500">
                            {product.rating || '4.5'}/5
                        </span>

                    </div>


                    {/* Price */}

                    <div className="flex items-center gap-3 mt-3">

                        <span className="text-[25px] sm:text-[28px] font-bold">
                            ${product.price}
                        </span>

                        {product.oldPrice && (

                            <span className="text-[25px] sm:text-[28px] text-gray-400 line-through font-bold">
                                ${product.oldPrice}
                            </span>

                        )}

                        {product.discount && (

                            <span className="bg-red-100 text-red-500 rounded-full px-3 py-1 text-xs">
                                -{product.discount}%
                            </span>

                        )}

                    </div>


                    {/* Description */}

                    <p className="text-gray-500 text-sm leading-6 mt-3">

                        {product.description ||
                            'This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.'}

                    </p>


                    <div className="border-t border-gray-200 mt-5"></div>


                    {/* Select Color */}

                    <div className="mt-5">

                        <p className="text-gray-500 text-sm mb-3">
                            Select Colors
                        </p>

                        <div className="flex items-center gap-3">

                            {colors.map((color, index) => (

                                <button
                                    key={color.name}
                                    onClick={() => setSelectedColor(index)}
                                    title={color.name}
                                    style={{
                                        backgroundColor: color.color
                                    }}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                                        selectedColor === index
                                            ? 'border-gray-300'
                                            : 'border-transparent'
                                    }`}
                                >

                                    {selectedColor === index && (

                                        <span className="text-white text-sm">
                                            ✓
                                        </span>

                                    )}

                                </button>

                            ))}

                        </div>

                    </div>


                    <div className="border-t border-gray-200 mt-5"></div>


                    {/* Select Size */}

                    <div className="mt-5">

                        <p className="text-gray-500 text-sm mb-3">
                            Choose Size
                        </p>

                        <div className="flex flex-wrap gap-2">

                            {sizes.map((size) => (

                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm transition ${
                                        selectedSize === size
                                            ? 'bg-black text-white'
                                            : 'bg-[#F0F0F0] text-gray-500 hover:bg-gray-200'
                                    }`}
                                >

                                    {size}

                                </button>

                            ))}

                        </div>

                    </div>


                    <div className="border-t border-gray-200 mt-5"></div>


                    {/* Quantity and Add Cart */}

                    <div className="flex flex-col sm:flex-row gap-3 mt-5">

                        {/* Quantity */}

                        <div className="flex items-center justify-between bg-[#F0F0F0] rounded-full px-5 py-3 sm:w-[130px]">

                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="cursor-pointer"
                            >

                                <FiMinus size={17} />

                            </button>

                            <span className="text-sm font-medium">
                                {quantity}
                            </span>

                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="cursor-pointer"
                            >

                                <FiPlus size={17} />

                            </button>

                        </div>


                        {/* Add To Cart */}

                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-black text-white rounded-full py-3 text-sm font-medium hover:bg-gray-800 transition"
                        >

                            Add to Cart

                        </button>

                    </div>

                </div>

            </div>


            {/* RATING & REVIEWS SECTION */}

            <div className="mt-16 w-full">

                {/* TABS */}

                <div className="grid grid-cols-3 border-b border-gray-200">

                    {['Product Details', 'Rating & Reviews', 'FAQs'].map(tab => (

                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-4 text-xs sm:text-base transition ${
                                activeTab === tab
                                    ? 'text-black font-semibold border-b-2 border-black'
                                    : 'text-gray-500 hover:text-black'
                            }`}
                        >
                            {tab}
                        </button>

                    ))}

                </div>


                {/* PRODUCT DETAILS TAB */}

                {activeTab === 'Product Details' && (

                    <div className="py-8 text-sm text-gray-500 leading-7">
                        {product.description ||
                            'This product is designed for comfort and everyday style. Enjoy its premium look and comfortable fit.'}
                    </div>

                )}


                {/* FAQs TAB */}

                {activeTab === 'FAQs' && (

                    <div className="py-8 space-y-5">

                        <div>
                            <h3 className="font-bold">
                                What sizes are available?
                            </h3>
                            <p className="text-sm text-gray-500 mt-2">
                                Small, Medium, Large and X-Large.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold">
                                How can I return this product?
                            </h3>
                            <p className="text-sm text-gray-500 mt-2">
                                Please check the store return policy for details.
                            </p>
                        </div>

                    </div>

                )}


                {/* RATING & REVIEWS TAB */}

                {activeTab === 'Rating & Reviews' && (

                    <div className="pt-7">

                        {/* Reviews Heading */}

                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                            <h2 className="text-xl sm:text-2xl font-bold">
                                All Reviews
                                <span className="text-gray-400 text-sm font-normal ml-1">
                                    ({allReviews.length})
                                </span>
                            </h2>


                            <div className="flex items-center gap-2">

                                {/* Filter Button */}

                                <button
                                    className="w-10 h-10 rounded-full bg-[#F0F0F0] flex items-center justify-center"
                                    title="Filter Reviews"
                                >
                                    <FaSlidersH size={14} />
                                </button>


                                {/* Latest Dropdown */}

                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-[#F0F0F0] rounded-full px-3 sm:px-4 py-3 text-xs sm:text-sm outline-none cursor-pointer"
                                >
                                    <option value="Latest">
                                        Latest
                                    </option>

                                    <option value="Oldest">
                                        Oldest
                                    </option>

                                    <option value="Highest">
                                        Highest Rating
                                    </option>

                                </select>


                                {/* Write Review */}

                                <button
                                    onClick={() => setReviewOpen(open => !open)}
                                    className="bg-black text-white rounded-full px-4 sm:px-6 py-3 text-xs sm:text-sm whitespace-nowrap hover:bg-gray-800 transition"
                                >
                                    {reviewOpen ? 'Close Review' : 'Write a Review'}
                                </button>

                            </div>

                        </div>


                        {reviewOpen && (
                            <form onSubmit={submitReview} className="mb-6 grid gap-3 rounded-2xl border border-gray-200 p-4 sm:grid-cols-2">
                                <input required maxLength={50} value={reviewName} onChange={e => setReviewName(e.target.value)} placeholder="Your name" className="rounded-xl border p-3 text-sm" />
                                <select value={reviewRating} onChange={e => setReviewRating(Number(e.target.value))} className="rounded-xl border p-3 text-sm" aria-label="Rating">
                                    {[5, 4, 3, 2, 1].map(value => <option key={value} value={value}>{value} stars</option>)}
                                </select>
                                <textarea required minLength={5} maxLength={500} rows={3} value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Share your experience" className="rounded-xl border p-3 text-sm sm:col-span-2" />
                                <button className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white sm:col-span-2 sm:justify-self-start">Submit Review</button>
                            </form>
                        )}

                        {/* REVIEW CARDS */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {displayedReviews.map((review, index) => (

                                <div
                                    key={index}
                                    className="border border-gray-200 rounded-xl p-4 sm:p-5"
                                >

                                    {/* Stars and Menu */}

                                    <div className="flex items-center justify-between">

                                        {renderStars(review.rating)}

                                        <button className="text-gray-400">
                                            <FaEllipsisH size={15} />
                                        </button>

                                    </div>


                                    {/* Customer Name */}

                                    <div className="flex items-center gap-2 mt-3">

                                        <h3 className="font-bold text-sm">
                                            {review.name}
                                        </h3>

                                        <FaCheckCircle className="text-green-500 text-xs" />

                                    </div>


                                    {/* Review Text */}

                                    <p className="text-gray-500 text-xs sm:text-sm leading-6 mt-2">
                                        "{review.text}"
                                    </p>


                                    {/* Review Date */}

                                    <p className="text-gray-400 text-xs mt-4">
                                        Posted on {review.date}
                                    </p>

                                </div>

                            ))}

                        </div>


                        {/* LOAD MORE */}

                        {!showAllReviews && (

                            <div className="flex justify-center mt-7">

                                <button
                                    onClick={() => setShowAllReviews(true)}
                                    className="border border-gray-200 rounded-full px-8 py-3 text-xs sm:text-sm font-medium hover:bg-gray-100 transition"
                                >
                                    Load More Reviews
                                </button>

                            </div>

                        )}

                    </div>

                )}

            </div>


            {/* YOU MIGHT ALSO LIKE */}

            <section className="mt-16">

                <h2 className="font-integral font-bold text-2xl sm:text-3xl text-center mb-8 uppercase">
                    You Might Also Like
                </h2>


                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">

                    {relatedProducts.map((item) => (

                        <Link
                            key={item.id}
                            to={`/products/${item.id}`}
                            onClick={() => {
                                setSelectedImage(0)
                                setSelectedColor(0)
                                setSelectedSize('Large')
                                setQuantity(1)
                                setActiveTab('Rating & Reviews')
                                setShowAllReviews(false)
                                window.scrollTo({
                                    top: 0,
                                    behavior: 'smooth'
                                })
                            }}
                            className="min-w-0"
                        >

                            {/* Product Image */}

                            <div className="aspect-square bg-[#F0EEED] rounded-xl overflow-hidden">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain p-3 hover:scale-105 transition duration-300"
                                />

                            </div>


                            {/* Product Name */}

                            <h3 className="font-bold text-xs sm:text-base mt-3 leading-tight">
                                {item.name}
                            </h3>


                            {/* Rating */}

                            <div className="flex items-center gap-1 mt-2">

                                {renderStars(Math.round(item.rating || 4))}

                                <span className="text-[10px] sm:text-xs text-gray-500">
                                    {item.rating || 4}/5
                                </span>

                            </div>


                            {/* Price */}

                            <div className="flex gap-2 items-center mt-2 flex-wrap">

                                <span className="font-bold text-sm sm:text-lg">
                                    ${item.price}
                                </span>

                                {item.oldPrice && (

                                    <span className="text-gray-400 line-through text-xs sm:text-sm">
                                        ${item.oldPrice}
                                    </span>

                                )}

                                {item.discount && (

                                    <span className="text-red-500 bg-red-100 rounded-full px-2 py-1 text-[10px]">
                                        -{item.discount}%
                                    </span>

                                )}

                            </div>

                        </Link>

                    ))}

                </div>

            </section>

            {recentlyViewed.filter(item => String(item.id) !== String(product.id)).length > 0 && (
                <section className="mt-16">
                    <h2 className="mb-8 text-center text-2xl font-bold uppercase sm:text-3xl">Recently Viewed</h2>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {recentlyViewed.filter(item => String(item.id) !== String(product.id)).slice(0, 4).map(item => <ProductCard key={item.id} {...item} />)}
                    </div>
                </section>
            )}

        </section>

    )
}

export default ProductDetails