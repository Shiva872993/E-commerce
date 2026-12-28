import React from "react";
import { Link, Navigate } from "react-router-dom";

const OrderSuccess = () => {

    const order = JSON.parse(
        localStorage.getItem("latestOrder") || "null"
    );

    if (!order) {
        return <Navigate to="/" replace />;
    }

    const deliveryFee = order.shipping === "Express" ? 30 : 15;
    const subtotal = order.total - deliveryFee;

    return (
        <section className="min-h-screen bg-[#F0F0F0] flex items-center justify-center px-4 py-12">

            <div className="max-w-2xl w-full bg-white rounded-3xl p-6 sm:p-10 shadow-sm">

                {/* Success Icon */}
                <div className="text-center mb-8">

                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mx-auto mb-5">
                        ✓
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                        Order Confirmed!
                    </h1>

                    <p className="text-gray-500">
                        Thank you for shopping with SHOP.CO.
                        Your order has been placed successfully.
                    </p>

                </div>

                {/* Order Details */}
                <div className="bg-[#F0F0F0] rounded-2xl p-5 mb-6">

                    <h2 className="text-xl font-bold mb-5">
                        Order Details
                    </h2>

                    <div className="space-y-4 text-sm">

                        <div className="flex justify-between gap-3">
                            <span className="text-gray-500">Order ID</span>
                            <span className="font-semibold">{order.orderId}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Order Date</span>
                            <span className="font-semibold">
                                {new Date(order.date).toLocaleDateString("en-IN")}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Payment Method</span>
                            <span className="font-semibold">{order.paymentMethod}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Shipping</span>
                            <span className="font-semibold">{order.shipping}</span>
                        </div>

                    </div>

                </div>

                {/* Customer Details */}
                <div className="border border-gray-200 rounded-2xl p-5 mb-6">

                    <h2 className="text-xl font-bold mb-4">
                        Delivery Address
                    </h2>

                    <p className="font-semibold">
                        {order.customer.firstName} {order.customer.lastName}
                    </p>

                    <p className="text-gray-500 text-sm mt-2">
                        {order.customer.address}
                    </p>

                    <p className="text-gray-500 text-sm">
                        {order.customer.city}, {order.customer.state} - {order.customer.pincode}
                    </p>

                    <p className="text-gray-500 text-sm mt-2">
                        {order.customer.phone}
                    </p>

                </div>

                {/* Products */}
                <div className="border border-gray-200 rounded-2xl p-5 mb-6">

                    <h2 className="text-xl font-bold mb-5">
                        Ordered Products
                    </h2>

                    <div className="space-y-4">

                        {order.products.map((item, index) => (

                            <div key={item.cartKey || item.id || index}
                                className="flex items-center gap-4">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 object-contain bg-[#F0F0F0] rounded-xl"
                                />

                                <div className="flex-1">
                                    <h3 className="font-semibold">
                                        {item.name}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Quantity: {item.quantity}
                                    </p>
                                </div>

                                <p className="font-bold">
                                    ₹{item.price * item.quantity}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Price Summary */}
                <div className="border border-gray-200 rounded-2xl p-5 mb-8">

                    <h2 className="text-xl font-bold mb-5">
                        Payment Summary
                    </h2>

                    <div className="space-y-3">

                        <div className="flex justify-between text-gray-500">
                            <span>Subtotal</span>
                            <span>₹{subtotal}</span>
                        </div>

                        <div className="flex justify-between text-gray-500">
                            <span>Delivery Fee</span>
                            <span>₹{deliveryFee}</span>
                        </div>

                        <div className="border-t pt-4 flex justify-between text-lg font-bold">
                            <span>Total Paid</span>
                            <span>₹{order.total}</span>
                        </div>

                    </div>

                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">

                    <Link
                        to="/shop"
                        className="flex-1 text-center bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition"
                    >
                        Continue Shopping
                    </Link>

                    <Link
                        to="/"
                        className="flex-1 text-center border border-black py-4 rounded-full font-semibold hover:bg-gray-100 transition"
                    >
                        Back to Home
                    </Link>

                </div>

            </div>

        </section>
    );
};

export default OrderSuccess;