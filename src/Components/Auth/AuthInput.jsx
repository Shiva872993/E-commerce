import React from "react";

const AuthInput = ({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
}) => {
    return (
        <div className="w-full">
            <label className="block mb-2 text-sm font-medium text-gray-700">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black transition"
            />
        </div>
    );
};

export default AuthInput;