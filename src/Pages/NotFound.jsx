import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {

    return (
        <section className="min-h-[65vh] flex items-center justify-center px-4 py-16">

            <div className="text-center">

                <h1 className="text-8xl sm:text-9xl font-extrabold">
                    404
                </h1>

                <h2 className="text-2xl sm:text-3xl font-bold mt-5">
                    Page Not Found
                </h2>

                <p className="text-gray-500 mt-3 mb-8">
                    Sorry! The page you are looking for doesn't exist.
                </p>

                <Link
                    to="/"
                    className="inline-block bg-black text-white px-10 py-3 rounded-full hover:bg-gray-800 transition"
                >
                    Back to Home
                </Link>

            </div>

        </section>
    );
};

export default NotFound;