import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: "",
        confirmPassword: ""

    });

    // Input Change

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,
            [name]: value

        });

    };

    // Signup Function

    const handleSignup = (e) => {

        e.preventDefault();

        if (formData.password.length < 6) {

            alert("Password must be at least 6 characters!");

            return;

        }

        if (formData.password !== formData.confirmPassword) {

            alert("Password does not match!");

            return;

        }

        const user = {

            name: formData.name,
            email: formData.email,
            password: formData.password

        };

        // Save User

        localStorage.setItem("user", JSON.stringify(user));

        // Hide Announcement Bar in Header

        window.dispatchEvent(new Event("accountCreated"));

        alert("Account created successfully!");

        navigate("/signin");

    };

    return (

        <section className="min-h-screen bg-white flex justify-center items-center px-4 py-10">

            <div className="w-full max-w-[450px] bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100">

                {/* Heading */}

                <h1 className="text-3xl font-bold text-center">

                    Create Account

                </h1>

                <p className="text-gray-500 text-center mt-2">

                    Sign up to get started

                </p>

                {/* Signup Form */}

                <form onSubmit={handleSignup} className="mt-7">

                    {/* Name */}

                    <div className="mb-4">

                        <label className="block text-sm font-medium mb-2">

                            Full Name

                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
                        />

                    </div>

                    {/* Email */}

                    <div className="mb-4">

                        <label className="block text-sm font-medium mb-2">

                            Email Address

                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
                        />

                    </div>

                    {/* Password */}

                    <div className="mb-4">

                        <label className="block text-sm font-medium mb-2">

                            Password

                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create password"
                                required
                                className="w-full border border-gray-300 rounded-lg p-3 pr-16 outline-none focus:border-black"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-sm font-semibold"
                            >

                                {showPassword ? "Hide" : "Show"}

                            </button>

                        </div>

                    </div>

                    {/* Confirm Password */}

                    <div className="mb-4">

                        <label className="block text-sm font-medium mb-2">

                            Confirm Password

                        </label>

                        <div className="relative">

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm password"
                                required
                                className="w-full border border-gray-300 rounded-lg p-3 pr-16 outline-none focus:border-black"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-3 text-sm font-semibold"
                            >

                                {showConfirmPassword ? "Hide" : "Show"}

                            </button>

                        </div>

                    </div>

                    {/* Create Account Button */}

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-full mt-4 font-semibold hover:bg-gray-800 transition"
                    >

                        Create Account

                    </button>

                </form>

                {/* Sign In Link */}

                <p className="text-center text-sm mt-6">

                    Already have an account?

                    <Link
                        to="/signin"
                        className="font-semibold underline ml-1"
                    >

                        Sign In

                    </Link>

                </p>

            </div>

        </section>

    );

};

export default Signup;