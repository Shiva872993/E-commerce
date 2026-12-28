import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem("cartItems")) || [];
    });

    const [wishlist, setWishlist] = useState(() => {
        return JSON.parse(localStorage.getItem("wishlist")) || [];
    });

    const [recentlyViewed, setRecentlyViewed] = useState(() => {
        return JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    });

    // Save Cart
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cart));
    }, [cart]);

    // Save Wishlist
    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
    }, [recentlyViewed]);

    const addRecentlyViewed = (product) => {
        setRecentlyViewed(prev => [product, ...prev.filter(item => String(item.id) !== String(product.id))].slice(0, 8));
    };

    // Add To Cart
    const addToCart = (product) => {

        setCart(prevCart => {

            const cartKey = product.cartKey ||
                `${product.id}-${product.selectedSize || "Large"}-${product.selectedColor || "Olive"}`;

            const existingProduct = prevCart.find(
                item => item.cartKey === cartKey
            );

            if (existingProduct) {
                return prevCart.map(item =>
                    item.cartKey === cartKey
                        ? {
                            ...item,
                            quantity: item.quantity + (product.quantity || 1)
                        }
                        : item
                );
            }

            return [
                ...prevCart,
                {
                    ...product,
                    cartKey,
                    quantity: product.quantity || 1
                }
            ];
        });
    };

    // Increase Quantity
    const increaseQuantity = (cartKey) => {
        setCart(prev =>
            prev.map(item =>
                item.cartKey === cartKey
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease Quantity
    const decreaseQuantity = (cartKey) => {
        setCart(prev =>
            prev.map(item =>
                item.cartKey === cartKey
                    ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                    : item
            )
        );
    };

    // Remove Cart Product
    const removeProduct = (cartKey) => {
        setCart(prev =>
            prev.filter(item => item.cartKey !== cartKey)
        );
    };

    // Add To Wishlist
    const addToWishlist = (product) => {
        setWishlist(prev => {
            const exists = prev.some(item => item.id === product.id);

            if (exists) return prev;

            return [...prev, product];
        });
    };

    // Remove From Wishlist
    const removeFromWishlist = (id) => {
        setWishlist(prev =>
            prev.filter(item => item.id !== id)
        );
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                wishlist,
                recentlyViewed,
                addRecentlyViewed,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeProduct,
                addToWishlist,
                removeFromWishlist
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const usecart = () => {
    return useContext(CartContext);
};