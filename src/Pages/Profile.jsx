import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const Profile = () => {

    const savedUser = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const [user, setUser] = useState(savedUser || {
        name: "",
        email: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        setMessage("Profile updated successfully!");
    };

    if (localStorage.getItem("isLoggedIn") !== "true") {
        return (
            <div className="text-center py-24 px-4">
                <h1 className="text-3xl font-bold mb-4">
                    Please Sign In
                </h1>

                <p className="text-gray-500 mb-6">
                    Sign in to view your profile.
                </p>

                <Link
                    to="/signin"
                    className="bg-black text-white px-8 py-3 rounded-full"
                >
                    Sign In
                </Link>
            </div>
        );
    }

    return (
        <section className="max-w-[800px] mx-auto px-4 sm:px-6 py-12">

            <div className="border border-gray-200 rounded-2xl p-6 sm:p-10">

                <div className="text-center mb-8">

                    <FaUserCircle className="text-7xl mx-auto text-gray-400 mb-4" />

                    <h1 className="text-3xl font-bold">
                        MY PROFILE
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your personal information
                    </p>

                </div>

                {message && (
                    <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-5 text-center">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={user.name || ""}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={user.email || ""}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition"
                    >
                        Save Changes
                    </button>

                </form>

                <Link
                    to="/orders"
                    className="block text-center mt-6 underline font-medium"
                >
                    View My Orders
                </Link>

            </div>

        </section>
    );
};

export default Profile;