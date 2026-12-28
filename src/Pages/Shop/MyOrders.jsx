import React from "react";
import { Link } from "react-router-dom";
import { FaBoxOpen } from "react-icons/fa";

const MyOrders = () => {
    const orders = JSON.parse(
        localStorage.getItem("orders") || "[]"
    );

    return (
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold">
                    MY ORDERS
                </h1>

                <span className="text-gray-500">
                    {orders.length} Orders
                </span>
            </div>

            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <FaBoxOpen className="text-7xl text-gray-300 mx-auto mb-5" />

                    <h2 className="text-2xl font-bold mb-3">
                        No Orders Yet!
                    </h2>

                    <p className="text-gray-500 mb-7">
                        You haven't placed any orders yet.
                    </p>

                    <Link
                        to="/shop"
                        className="bg-black text-white px-10 py-3 rounded-full"
                    >
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">

                    {orders.map((order) => (
                        <div
                            key={order.orderId}
                            className="border border-gray-200 rounded-2xl p-5 sm:p-7"
                        >
                            <div className="flex flex-col sm:flex-row justify-between gap-3 border-b pb-4 mb-5">

                                <div>
                                    <h2 className="font-bold text-lg">
                                        Order #{order.orderId}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {new Date(order.date).toLocaleDateString()}
                                    </p>
                                </div>

                                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm h-fit">
                                    Order Placed
                                </span>
                            </div>

                            <div className="space-y-4">

                                {order.products?.map((product, index) => (
                                    <div
                                        key={`${product.id}-${index}`}
                                        className="flex items-center gap-4"
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-20 h-20 object-contain bg-[#F0EEED] rounded-xl"
                                        />

                                        <div className="flex-1">
                                            <h3 className="font-semibold">
                                                {product.name}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                Quantity: {product.quantity}
                                            </p>

                                            <p className="font-bold mt-1">
                                                ${product.price}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                            </div>

                            <div className="border-t mt-5 pt-5 flex justify-between items-center">
                                <span className="font-semibold">
                                    Total Amount
                                </span>

                                <span className="text-xl font-bold">
                                    ₹{order.total}
                                </span>
                            </div>

                            <p className="text-sm text-gray-500 mt-3">
                                Payment: {order.paymentMethod}
                            </p>
                        </div>
                    ))}

                </div>
            )}

        </section>
    );
};

export default MyOrders;