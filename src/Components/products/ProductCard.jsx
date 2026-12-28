import React from 'react';
import { FaRegHeart, FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { usecart } from '../../Context/CartContext';

const ProductCard = ({ id, image, name, rating, price, oldPrice, discount }) => {

    const { wishlist, addToWishlist, removeFromWishlist } = usecart();

    const isWishlisted = wishlist.some(
        item => String(item.id) === String(id)
    );

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const product = {
            id,
            image,
            name,
            rating,
            price,
            oldPrice,
            discount
        };

        if (isWishlisted) {
            removeFromWishlist(id);
        } else {
            addToWishlist(product);
        }
    };

    return (

        <Link to={`/products/${id}`}>

            <div className="w-full min-w-0">

                <div className="relative w-full aspect-square overflow-hidden rounded-[10px] bg-[#F0EEED] flex items-center justify-center">

                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-contain scale-[1.35]"
                    />

                    <button
                        onClick={handleWishlist}
                        className="absolute top-3 right-3 z-10 bg-white rounded-full p-2.5 shadow-md hover:scale-110 transition"
                        aria-label="Toggle wishlist"
                    >
                        {isWishlisted ? (
                            <FaHeart className="text-red-500 text-lg" />
                        ) : (
                            <FaRegHeart className="text-gray-700 text-lg hover:text-red-500" />
                        )}
                    </button>

                </div>

                <h4 className="mt-2 text-[10px] sm:text-[30px] md:text-[13px] lg:text-[20px] font-bold leading-tight">
                    {name}
                </h4>

                <div className="flex items-center gap-1 mt-1">

                    <div className="flex text-[25px]">

                        {Array.from({ length: 5 }, (_, index) => {

                            const starValue = rating - index;

                            return (
                                <span key={index} className="relative text-gray-300">

                                    ★

                                    <span
                                        className="absolute top-0 left-0 overflow-hidden text-[#FFC633]"
                                        style={{
                                            width: `${Math.max(0, Math.min(1, starValue)) * 100}%`
                                        }}
                                    >
                                        ★
                                    </span>

                                </span>
                            );

                        })}

                    </div>

                    <span className="text-[15px] text-gray-500">
                        {rating}/5
                    </span>

                </div>

                <div className="flex items-center gap-1 sm:gap-2 mt-1 flex-wrap">

                    <span className="text-[12px] sm:text-[14px] md:text-[20px] font-bold">
                        ${price}
                    </span>

                    {oldPrice && (
                        <>
                            <span className="text-[10px] sm:text-[12px] text-gray-400 line-through">
                                ${oldPrice}
                            </span>

                            <span className="text-[8px] sm:text-[10px] text-red-500 bg-red-100 rounded-full px-2 py-1">
                                -{discount}%
                            </span>
                        </>
                    )}

                </div>

            </div>

        </Link>

    );
};

export default ProductCard;