import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const SignIn = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    // Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setError("");
    };

    // Login Function
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setError("Please fill all fields.");
            return;
        }

        // Registered user data
        const savedUser = JSON.parse(
            localStorage.getItem("user") || "null"
        );

        if (!savedUser) {
            setError("Account not found. Please create an account first.");
            return;
        }

        // Check email and password
        if (
            savedUser.email === formData.email &&
            savedUser.password === formData.password
        ) {

            localStorage.setItem("isLoggedIn", "true");

            // Update Header
            window.dispatchEvent(new Event("authChanged"));

            navigate("/");

        } else {
            setError("Invalid email or password.");
        }
    };

    return (

        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-md">

                {/* Logo */}

                <Link
                    to="/"
                    className="block text-center text-4xl font-extrabold tracking-tight mb-8"
                >
                    SHOP.CO
                </Link>

                {/* Heading */}

                <div className="text-center mb-8">

                    <h1 className="text-3xl sm:text-4xl font-bold">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-500 mt-3 text-sm">
                        Please enter your details to sign in.
                    </p>

                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {/* Email */}

                    <div>

                        <label className="block text-sm font-semibold mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black"
                        />

                    </div>

                    {/* Password */}

                    <div>

                        <label className="block text-sm font-semibold mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 outline-none focus:border-black"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                            >

                                {showPassword ? (
                                    <FaRegEyeSlash size={19} />
                                ) : (
                                    <FaRegEye size={19} />
                                )}

                            </button>

                        </div>

                    </div>

                    {/* Forgot Password */}

                    <div className="flex justify-end">

                        <Link
                            to="/forgot-password"
                            className="text-sm font-medium underline"
                        >
                            Forgot Password?
                        </Link>

                    </div>

                    {/* Error */}

                    {error && (

                        <p className="text-red-500 text-sm">
                            {error}
                        </p>

                    )}

                    {/* Sign In Button */}

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3.5 rounded-full font-semibold hover:bg-gray-800 transition"
                    >
                        Sign In
                    </button>

                </form>

                {/* Create Account */}

                <p className="text-center text-sm text-gray-500 mt-7">

                    Don't have an account?

                    <Link
                        to="/signup"
                        className="text-black font-semibold ml-1 underline"
                    >
                        Sign Up
                    </Link>

                </p>

                {/* Back Home */}

                <Link
                    to="/"
                    className="block text-center text-sm text-gray-500 mt-5 hover:text-black"
                >
                    ← Back to Home
                </Link>

            </div>

        </div>

    );

};

export default SignIn;