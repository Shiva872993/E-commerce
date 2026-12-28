import React from 'react';
import { FaRegHeart, FaTrash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { usecart } from '../Context/CartContext';

const Wishlist = () => {

    const {
        wishlist,
        removeFromWishlist,
        addToCart
    } = usecart();

    const navigate = useNavigate();

    // Add To Cart
    const handleAddToCart = (product) => {

        addToCart({
            ...product,
            cartKey: `${product.id}-Large-Olive`,
            selectedSize: 'Large',
            selectedColor: 'Olive',
            quantity: 1
        });

        navigate('/CartPages');
    };

    return (

        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10">

            <div className="flex items-center justify-between mb-8">

                <h1 className="text-3xl sm:text-4xl font-bold">
                    Wishlist
                </h1>

                <span className="text-gray-500">
                    {wishlist.length} Items
                </span>

            </div>

            {wishlist.length === 0 ? (

                <div className="flex flex-col items-center justify-center py-20 text-center">

                    <FaRegHeart className="text-7xl text-gray-300 mb-5" />

                    <h2 className="text-2xl font-bold mb-3">
                        Your Wishlist is Empty!
                    </h2>

                    <p className="text-gray-500 mb-7">
                        Save your favorite products here.
                    </p>
                    <Link
                        to="/"
                        className="bg-black text-white px-10 py-3 rounded-full hover:bg-gray-800 transition" >
                        Back to Shopping
                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {wishlist.map(product => (

                        <div
                            key={product.id}
                            className="rounded-2xl border border-gray-200 p-3"
                        >

                            <div className="relative aspect-square bg-[#F0EEED] rounded-xl overflow-hidden">

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-contain p-4"
                                />

                                <button
                                    onClick={() => removeFromWishlist(product.id)}
                                    className="absolute top-3 right-3 bg-white text-red-500 p-3 rounded-full shadow hover:bg-red-50"
                                >
                                    <FaTrash />
                                </button>

                            </div>

                            <div className="pt-4">

                                <h2 className="font-bold text-lg">
                                    {product.name}
                                </h2>

                                <p className="text-yellow-500 text-sm my-2">
                                    ⭐ {product.rating || 4.5}/5
                                </p>

                                <p className="text-xl font-bold mb-4">
                                    ${product.price}
                                </p>

                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition"
                                >
                                    Add to Cart
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </section>
    );
};

export default Wishlist;