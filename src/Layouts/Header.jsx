import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import { RxCross2 } from "react-icons/rx";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoCartOutline, IoLogInOutline } from "react-icons/io5";

import {
    FaRegUserCircle, FaRegHeart, FaUser, FaBox, FaHeart, FaShoppingBag, FaSignOutAlt,
} from "react-icons/fa";

import { HiMenu } from "react-icons/hi";
import { MdPersonAdd } from "react-icons/md";

import { usecart } from "../Context/CartContext";

const Header = () => {

    const [isopen, setIsOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    );

    const [showAnnouncement, setShowAnnouncement] = useState(true);

    const accountRef = useRef(null);

    const navigate = useNavigate();

    const { cart, wishlist } = usecart();

    const cartCount = cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    const wishlistCount = wishlist.length;

    const catgory = ["Man", "Women", "Kids", "T-Shirt"];

    // Login status update
    useEffect(() => {

        const updateLoginStatus = () => {
            const status =
                localStorage.getItem("isLoggedIn") === "true";

            setIsLoggedIn(status);
        };

        window.addEventListener("authChanged", updateLoginStatus);

        window.addEventListener("storage", updateLoginStatus);

        return () => {
            window.removeEventListener(
                "authChanged",
                updateLoginStatus
            );

            window.removeEventListener(
                "storage",
                updateLoginStatus
            );
        };

    }, []);

    // Dropdown outside click
    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                accountRef.current &&
                !accountRef.current.contains(event.target)
            ) {
                setAccountOpen(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        const query = searchTerm.trim();
        if (!query) return;
        navigate(`/search?q=${encodeURIComponent(query)}`);
        setSearchOpen(false);
        setSearchTerm("");
        setIsOpen(false);
    };

    // Logout
    const handleLogout = () => {

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");

        setIsLoggedIn(false);
        setAccountOpen(false);

        window.dispatchEvent(new Event("authChanged"));

        navigate("/signin");

    };

    return (

        <header className="sticky top-0 z-[9999] w-full bg-white">

            {/* Announcement Bar */}

            {showAnnouncement && !isLoggedIn && (

                <div className="bg-black text-white px-4 py-2 flex items-center justify-center relative text-center">

                    <p className="text-xs sm:text-sm">

                        Sign up and get 20% off to your first order.

                        <Link
                            to="/signup"
                            className="underline font-medium ml-1"
                        >
                            Sign Up Now
                        </Link>

                    </p>

                    <button
                        onClick={() => setShowAnnouncement(false)}
                        className="absolute right-4"
                    >
                        <RxCross2 size={18} />
                    </button>

                </div>

            )}

            {/* Navbar */}

            <nav className="w-full border-b border-gray-100">

                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-5">

                    {/* Mobile Menu */}

                    <button
                        className="lg:hidden"
                        onClick={() => setIsOpen(!isopen)}
                    >

                        {isopen ? (
                            <RxCross2 size={25} />
                        ) : (
                            <HiMenu size={25} />
                        )}

                    </button>

                    {/* Logo */}

                    <Link
                        to="/"
                        className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                    >
                        SHOP.CO
                    </Link>

                    {/* Desktop Menu */}

                    <div className="hidden lg:flex items-center gap-6 text-sm">

                        <div className="relative group">

                            <button className="flex items-center gap-1">
                                Shop
                                <span>⌄</span>
                            </button>

                            <div className="absolute hidden group-hover:block top-full left-0 pt-3 w-44 z-50">

                                <div className="bg-white shadow-lg rounded-lg border p-2">

                                    {catgory.map((item) => (

                                        <Link
                                            key={item}
                                            to={`/category/${item}`}
                                            className="block px-3 py-2 hover:bg-gray-100 rounded"
                                        >
                                            {item}
                                        </Link>

                                    ))}

                                </div>

                            </div>

                        </div>

                        <Link to="/shop">On Sale</Link>

                        <Link to="/new-arrivals">New Arrivals</Link>

                        <Link to="/brands">Brands</Link>

                    </div>

                    {/* Search */}

                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-[400px] bg-[#F0F0F0] rounded-full px-4 py-3 items-center gap-3">
                        <button type="submit" aria-label="Search"><FaMagnifyingGlass className="text-gray-500" /></button>
                        <input type="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search for products..." className="bg-transparent outline-none w-full text-sm" />
                    </form>

                    {/* Right Icons */}

                    <div className="flex items-center gap-4 sm:gap-5">

                        <button type="button" className="md:hidden shrink-0 relative z-10 p-2 rounded-full hover:bg-gray-100 active:bg-gray-200" onClick={() => setSearchOpen((open) => !open)} aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen}>
                            {searchOpen ? <RxCross2 size={22} /> : <FaMagnifyingGlass size={20} />}
                        </button>

                        {/* Wishlist */}

                        <Link
                            to="/WishList"
                            className="relative"
                        >

                            <FaRegHeart size={21} />

                            {wishlistCount > 0 && (

                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                                    {wishlistCount}
                                </span>

                            )}

                        </Link>

                        {/* Cart */}

                        <Link
                            to="/CartPages"
                            className="relative"
                        >

                            <IoCartOutline size={23} />

                            {cartCount > 0 && (

                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                                    {cartCount}
                                </span>

                            )}

                        </Link>

                        {/* User Account */}

                        <div
                            className="relative"
                            ref={accountRef}
                        >

                            <button
                                onClick={() =>
                                    setAccountOpen(!accountOpen)
                                }
                                className="flex items-center justify-center"
                                aria-label="My Account"
                            >

                                <FaRegUserCircle
                                    size={22}
                                    className="cursor-pointer"
                                />

                            </button>

                            {accountOpen && (

                                <div className="absolute right-0 top-full mt-4 w-[250px] bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-[100]">

                                    {/* Dropdown Heading */}

                                    <div className="px-4 py-4 border-b">

                                        <h3 className="font-bold text-lg">
                                            My Account
                                        </h3>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Manage your SHOP.CO account
                                        </p>

                                    </div>

                                    {!isLoggedIn ? (

                                        <>

                                            <Link
                                                to="/signin"
                                                onClick={() => setAccountOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                                            >

                                                <IoLogInOutline size={19} />

                                                Sign In

                                            </Link>

                                            <Link
                                                to="/signup"
                                                onClick={() => setAccountOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                                            >

                                                <MdPersonAdd size={19} />

                                                Create Account

                                            </Link>

                                        </>

                                    ) : (

                                        <>

                                            <Link
                                                to="/profile"
                                                onClick={() => setAccountOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                                            >

                                                <FaUser size={17} />

                                                My Profile

                                            </Link>

                                            <Link
                                                to="/orders"
                                                onClick={() => setAccountOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                                            >

                                                <FaBox size={17} />

                                                My Orders

                                            </Link>

                                        </>

                                    )}

                                    {/* Wishlist */}

                                    <Link
                                        to="/WishList"
                                        onClick={() => setAccountOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                                    >

                                        <FaHeart size={17} />

                                        My Wishlist

                                    </Link>

                                    {/* Cart */}

                                    <Link
                                        to="/CartPages"
                                        onClick={() => setAccountOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                                    >

                                        <FaShoppingBag size={17} />

                                        My Cart

                                    </Link>

                                    {/* Logout */}

                                    {isLoggedIn && (

                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 border-t"
                                        >

                                            <FaSignOutAlt size={17} />

                                            Logout

                                        </button>

                                    )}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

                {searchOpen && (
                    <form onSubmit={handleSearch} className="block md:hidden w-full px-4 pb-4 pt-2 bg-white border-b border-gray-100">
                        <div className="flex w-full items-center gap-3 rounded-full bg-[#F0F0F0] px-4 py-3">
                            <button type="submit" aria-label="Search" className="shrink-0"><FaMagnifyingGlass className="text-gray-500" /></button>
                            <input autoFocus type="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search for products..." className="bg-transparent outline-none w-full text-sm" />
                        </div>
                    </form>
                )}

                {/* Mobile Menu */}

                {isopen && (

                    <div className="lg:hidden border-t px-5 py-4 bg-white">

                        <div className="flex flex-col gap-4">

                            <Link
                                to="/shop"
                                onClick={() => setIsOpen(false)}
                            >
                                Shop
                            </Link>

                            <Link
                                to="/shop"
                                onClick={() => setIsOpen(false)}
                            >
                                On Sale
                            </Link>

                            <Link
                                to="/new-arrivals"
                                onClick={() => setIsOpen(false)}
                            >
                                New Arrivals
                            </Link>

                            <Link
                                to="/brands"
                                onClick={() => setIsOpen(false)}
                            >
                                Brands
                            </Link>

                        </div>

                    </div>

                )}

            </nav>

        </header>

    );

};

export default Header;