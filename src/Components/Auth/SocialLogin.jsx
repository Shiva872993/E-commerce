import React from "react";

const SocialLogin = () => {
    return (
        <div className="space-y-3">

            <button
                type="button"
                className="w-full border border-gray-300 py-3 rounded-xl flex justify-center items-center gap-3 hover:bg-gray-50 transition"
            >
                <span className="font-bold text-blue-600">G</span>
                Continue with Google
            </button>

            <button
                type="button"
                className="w-full border border-gray-300 py-3 rounded-xl flex justify-center items-center gap-3 hover:bg-gray-50 transition"
            >
                <span className="font-bold text-blue-700">f</span>
                Continue with Facebook
            </button>

        </div>
    );
};

export default SocialLogin;