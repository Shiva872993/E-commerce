import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';
import { FiTag } from 'react-icons/fi';
import { usecart } from '../Context/CartContext';

const Cart = () => {

    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeProduct
    } = usecart();

    const [promoCode, setPromoCode] = useState('');
    const [discountApplied, setDiscountApplied] = useState(false);
    const [promoMessage, setPromoMessage] = useState('');

    // Cart Products
    const cartProducts = cart;

    // Subtotal
    const subtotal = cartProducts.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Discount
    const discount = discountApplied
        ? Math.round(subtotal * 0.20)
        : 0;

    // Delivery
    const deliveryFee = cartProducts.length > 0 ? 15 : 0;

    // Total
    const total = subtotal - discount + deliveryFee;

    // Apply Promo Code
    const applyPromo = () => {

        if (promoCode.trim().toUpperCase() === 'SAVE20') {

            setDiscountApplied(true);
            setPromoMessage('Promo code applied successfully!');

        } else {

            setDiscountApplied(false);
            setPromoMessage('Invalid promo code');

        }
    };

    return (

        <section className="w-full bg-white px-4 sm:px-6 lg:px-10 xl:px-[100px] pb-16">

            {/* Breadcrumb */}

            <div className="flex items-center gap-2 text-sm text-gray-400 py-5 border-t border-gray-100">

                <Link to="/" className="hover:text-black">
                    Home
                </Link>

                <IoIosArrowForward />

                <span className="text-black">
                    Cart
                </span>

            </div>

            {/* Heading */}

            <h1 className="font-integral font-bold text-3xl sm:text-4xl mb-6">
                YOUR CART
            </h1>

            {/* Main Layout */}

            {cartProducts.length === 0 ? (

                <div className="border border-gray-200 rounded-2xl p-10 text-center">

                    <h2 className="text-2xl font-bold">
                        Your cart is empty
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Add some products to your cart.
                    </p>

                    <Link
                        to="/"
                        className="inline-block bg-black text-white rounded-full px-8 py-3 mt-5" >
                        Back to Shopping
                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-5 lg:gap-6">

                    {/* LEFT SIDE - CART PRODUCTS */}

                    <div className="border border-gray-200 rounded-2xl p-3 sm:p-5">

                        {cartProducts.map((item, index) => (

                            <div
                                key={item.cartKey}
                                className={`flex gap-3 sm:gap-4 py-4 ${index !== cartProducts.length - 1
                                    ? 'border-b border-gray-100'
                                    : ''
                                    }`}
                            >

                                {/* Image */}

                                <div className="w-[95px] h-[100px] sm:w-[125px] sm:h-[125px] shrink-0 bg-[#F0EEED] rounded-xl flex items-center justify-center">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-contain p-2"
                                    />

                                </div>

                                {/* Product Information */}

                                <div className="flex flex-1 flex-col justify-between min-w-0">

                                    <div className="flex justify-between gap-2">

                                        <div className="min-w-0">

                                            <h3 className="font-bold text-sm sm:text-lg leading-tight">
                                                {item.name}
                                            </h3>

                                            <p className="text-xs text-gray-500 mt-1">
                                                Size: {item.selectedSize || item.size || 'Large'}
                                            </p>

                                            <p className="text-xs text-gray-500">
                                                Color: {item.selectedColor || item.color || 'Olive'}
                                            </p>

                                        </div>

                                        {/* Delete */}

                                        <button
                                            onClick={() => removeProduct(item.cartKey)}
                                            className="text-red-500 hover:text-red-700 text-sm sm:text-base shrink-0"
                                            aria-label="Remove product"
                                        >
                                            <FaTrash />
                                        </button>

                                    </div>

                                    <div className="flex items-center justify-between gap-2 mt-3">

                                        {/* Price */}

                                        <h3 className="font-bold text-lg sm:text-xl">
                                            ${item.price * item.quantity}
                                        </h3>

                                        {/* Quantity */}

                                        <div className="flex items-center gap-3 sm:gap-4 bg-[#F0F0F0] rounded-full px-3 sm:px-4 py-2">

                                            <button
                                                onClick={() => decreaseQuantity(item.cartKey)}
                                                className="text-lg font-medium"
                                            >
                                                −
                                            </button>

                                            <span className="text-sm font-medium">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => increaseQuantity(item.cartKey)}
                                                className="text-lg font-medium"
                                            >
                                                +
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* RIGHT SIDE - ORDER SUMMARY */}

                    <div className="border border-gray-200 rounded-2xl p-5 sm:p-6 h-fit">

                        <h2 className="font-bold text-xl mb-5">
                            Order Summary
                        </h2>

                        {/* Subtotal */}

                        <div className="flex justify-between mb-4">

                            <span className="text-gray-500">
                                Subtotal
                            </span>

                            <span className="font-bold">
                                ${subtotal}
                            </span>

                        </div>

                        {/* Discount */}

                        <div className="flex justify-between mb-4">

                            <span className="text-gray-500">
                                Discount (-20%)
                            </span>

                            <span className="font-bold text-red-500">
                                -${discount}
                            </span>

                        </div>

                        {/* Delivery */}

                        <div className="flex justify-between mb-5">

                            <span className="text-gray-500">
                                Delivery Fee
                            </span>

                            <span className="font-bold">
                                ${deliveryFee}
                            </span>

                        </div>

                        {/* Total */}

                        <div className="border-t border-gray-200 pt-4 flex justify-between items-center">

                            <span className="font-medium">
                                Total
                            </span>

                            <span className="font-bold text-xl">
                                ${total}
                            </span>

                        </div>

                        {/* Promo Code */}

                        <div className="flex gap-2 mt-5">

                            <div className="flex items-center gap-2 bg-[#F0F0F0] rounded-full px-3 flex-1 min-w-0">

                                <FiTag className="text-gray-400 shrink-0" />

                                <input
                                    type="text"
                                    placeholder="Add promo code"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    className="bg-transparent outline-none w-full min-w-0 text-sm py-3"
                                />

                            </div>

                            <button
                                onClick={applyPromo}
                                className="bg-black text-white rounded-full px-5 sm:px-7 text-sm hover:bg-gray-800"
                            >
                                Apply
                            </button>

                        </div>

                        {promoMessage && (

                            <p className={`text-xs mt-2 ${discountApplied
                                ? 'text-green-600'
                                : 'text-red-500'
                                }`}>
                                {promoMessage}
                            </p>

                        )}

                        {/* Checkout */}

                        <Link
                            to="/checkout"
                            className="w-full bg-black text-white rounded-full py-4 mt-5 flex items-center justify-center gap-3 hover:bg-gray-800 transition">
                            <span className="text-sm">
                                Go to Checkout
                            </span>

                            <IoIosArrowForward />
                        </Link>

                    </div>

                </div>

            )}

        </section>
    );
};

export default Cart;