import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { usecart } from "../../Context/CartContext";
import { FaArrowLeft, FaLock } from "react-icons/fa";

const Checkout = () => {
    const { cart } = usecart();
    const navigate = useNavigate();

    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [shipping, setShipping] = useState("Standard");

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const [upiId, setUpiId] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [cardName, setCardName] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [bank, setBank] = useState("");

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const deliveryFee =
        cart.length === 0 ? 0 : shipping === "Express" ? 30 : 15;

    const total = subtotal + deliveryFee;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        if (
            !formData.firstName ||
            !formData.lastName ||
            !formData.email ||
            !formData.phone ||
            !formData.address ||
            !formData.city ||
            !formData.state ||
            !formData.pincode
        ) {
            alert("Please fill all delivery details.");
            return;
        }

        if (paymentMethod === "UPI" && !upiId.trim()) {
            alert("Please enter your UPI ID.");
            return;
        }

        if (
            (paymentMethod === "Debit Card" ||
                paymentMethod === "Credit Card") &&
            (!cardNumber || !cardName || !expiry || !cvv)
        ) {
            alert("Please fill all card details.");
            return;
        }

        if (paymentMethod === "Net Banking" && !bank) {
            alert("Please select your bank.");
            return;
        }

        const order = {
            orderId: "SHOP" + Date.now(),
            customer: formData,
            products: cart,
            paymentMethod,
            paymentStatus:
                paymentMethod === "COD"
                    ? "Pay on Delivery"
                    : "Demo Payment Successful",
            shipping,
            subtotal,
            deliveryFee,
            total,
            date: new Date().toISOString(),
        };

        localStorage.setItem(
            "latestOrder",
            JSON.stringify(order)
        );

        const oldOrders = JSON.parse(
            localStorage.getItem("orders") || "[]"
        );

        localStorage.setItem(
            "orders",
            JSON.stringify([order, ...oldOrders])
        );

        localStorage.setItem("cartItems", JSON.stringify([]));

        window.dispatchEvent(new Event("storage"));

        navigate("/order-success");
    };

    const inputClass =
        "w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition";

    const paymentMethods = [
        "COD",
        "UPI",
        "Google Pay",
        "PhonePe",
        "Paytm",
        "Debit Card",
        "Credit Card",
        "Net Banking",
    ];

    return (
        <div className="min-h-screen bg-white px-4 md:px-8 py-10">

            {/* BREADCRUMB */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Link to="/" className="hover:text-black">
                        Home
                    </Link>
                    <span>/</span>
                    <Link to="/cart" className="hover:text-black">
                        Cart
                    </Link>
                    <span>/</span>
                    <span className="text-black">Checkout</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mt-5">
                    Checkout
                </h1>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
            >

                {/* LEFT SECTION */}
                <div className="lg:col-span-2 space-y-8">

                    {/* CONTACT INFORMATION */}
                    <div className="border border-gray-200 rounded-2xl p-5 md:p-7">
                        <h2 className="text-xl font-bold mb-5">
                            Contact Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                value={formData.firstName}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                value={formData.lastName}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                        </div>
                    </div>

                    {/* DELIVERY ADDRESS */}
                    <div className="border border-gray-200 rounded-2xl p-5 md:p-7">
                        <h2 className="text-xl font-bold mb-5">
                            Delivery Address
                        </h2>

                        <div className="space-y-4">

                            <input
                                type="text"
                                name="address"
                                placeholder="Full Address"
                                value={formData.address}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <input
                                    type="text"
                                    name="city"
                                    placeholder="City"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />

                                <input
                                    type="text"
                                    name="state"
                                    placeholder="State"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />

                                <input
                                    type="text"
                                    name="pincode"
                                    placeholder="PIN Code"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />

                            </div>
                        </div>
                    </div>

                    {/* SHIPPING METHOD */}
                    <div className="border border-gray-200 rounded-2xl p-5 md:p-7">
                        <h2 className="text-xl font-bold mb-5">
                            Shipping Method
                        </h2>

                        <div className="space-y-3">

                            <label className="flex justify-between items-center border rounded-xl p-4 cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="shipping"
                                        checked={shipping === "Standard"}
                                        onChange={() => setShipping("Standard")}
                                        className="accent-black"
                                    />
                                    <div>
                                        <p className="font-semibold">Standard Delivery</p>
                                        <p className="text-sm text-gray-500">
                                            Delivery in 5-7 days
                                        </p>
                                    </div>
                                </div>

                                <span className="font-semibold">₹15</span>
                            </label>

                            <label className="flex justify-between items-center border rounded-xl p-4 cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="shipping"
                                        checked={shipping === "Express"}
                                        onChange={() => setShipping("Express")}
                                        className="accent-black"
                                    />
                                    <div>
                                        <p className="font-semibold">Express Delivery</p>
                                        <p className="text-sm text-gray-500">
                                            Delivery in 2-3 days
                                        </p>
                                    </div>
                                </div>

                                <span className="font-semibold">₹30</span>
                            </label>

                        </div>
                    </div>

                    {/* PAYMENT METHOD */}
                    <div className="border border-gray-200 rounded-2xl p-5 md:p-7">

                        <h2 className="text-xl font-bold mb-5">
                            Payment Method
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                            {paymentMethods.map((method) => (
                                <label
                                    key={method}
                                    className={`flex items-center gap-3 border rounded-xl p-4 cursor-pointer transition ${paymentMethod === method
                                        ? "border-black bg-gray-50"
                                        : "border-gray-200"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value={method}
                                        checked={paymentMethod === method}
                                        onChange={() => setPaymentMethod(method)}
                                        className="accent-black"
                                    />

                                    <span className="font-medium">
                                        {method === "COD"
                                            ? "Cash on Delivery"
                                            : method}
                                    </span>
                                </label>
                            ))}

                        </div>

                        {/* UPI */}
                        {paymentMethod === "UPI" && (
                            <div className="mt-5">
                                <label className="block font-medium mb-2">
                                    UPI ID
                                </label>

                                <input
                                    type="text"
                                    placeholder="example@upi"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                        )}

                        {/* GOOGLE PAY */}
                        {paymentMethod === "Google Pay" && (
                            <div className="mt-5 bg-gray-50 rounded-xl p-4">
                                <p className="font-semibold">Google Pay Selected</p>
                                <p className="text-sm text-gray-500 mt-1">
                                    Demo payment using Google Pay.
                                </p>
                            </div>
                        )}

                        {/* PHONEPE */}
                        {paymentMethod === "PhonePe" && (
                            <div className="mt-5 bg-gray-50 rounded-xl p-4">
                                <p className="font-semibold">PhonePe Selected</p>
                                <p className="text-sm text-gray-500 mt-1">
                                    Demo payment using PhonePe.
                                </p>
                            </div>
                        )}

                        {/* PAYTM */}
                        {paymentMethod === "Paytm" && (
                            <div className="mt-5 bg-gray-50 rounded-xl p-4">
                                <p className="font-semibold">Paytm Selected</p>
                                <p className="text-sm text-gray-500 mt-1">
                                    Demo payment using Paytm.
                                </p>
                            </div>
                        )}

                        {/* CARD DETAILS */}
                        {(paymentMethod === "Debit Card" ||
                            paymentMethod === "Credit Card") && (
                                <div className="mt-5 space-y-4">

                                    <input
                                        type="text"
                                        placeholder="Cardholder Name"
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value)}
                                        className={inputClass}
                                    />

                                    <input
                                        type="text"
                                        placeholder="Card Number (Demo Only)"
                                        maxLength={19}
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(e.target.value)}
                                        className={inputClass}
                                    />

                                    <div className="grid grid-cols-2 gap-4">

                                        <input
                                            type="text"
                                            placeholder="MM/YY"
                                            value={expiry}
                                            onChange={(e) => setExpiry(e.target.value)}
                                            className={inputClass}
                                        />

                                        <input
                                            type="password"
                                            placeholder="CVV"
                                            maxLength={4}
                                            value={cvv}
                                            onChange={(e) => setCvv(e.target.value)}
                                            className={inputClass}
                                        />

                                    </div>
                                </div>
                            )}

                        {/* NET BANKING */}
                        {paymentMethod === "Net Banking" && (
                            <div className="mt-5">

                                <label className="block font-medium mb-2">
                                    Select Your Bank
                                </label>

                                <select
                                    value={bank}
                                    onChange={(e) => setBank(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">Choose Bank</option>
                                    <option value="SBI">State Bank of India</option>
                                    <option value="HDFC">HDFC Bank</option>
                                    <option value="ICICI">ICICI Bank</option>
                                    <option value="Axis">Axis Bank</option>
                                    <option value="PNB">Punjab National Bank</option>
                                    <option value="Kotak">Kotak Mahindra Bank</option>
                                </select>

                            </div>
                        )}

                        <div className="mt-5 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                            <p className="text-sm text-yellow-800">
                                Demo Payment Only. No real money will be transferred.
                                Do not enter real card or banking details.
                            </p>
                        </div>

                    </div>
                </div>

                {/* RIGHT SECTION - ORDER SUMMARY */}
                <div className="lg:col-span-1">

                    <div className="border border-gray-200 rounded-2xl p-5 md:p-7 sticky top-5">

                        <h2 className="text-xl font-bold mb-6">
                            Order Summary
                        </h2>

                        {cart.length === 0 ? (
                            <div className="text-center py-6">
                                <p className="text-gray-500 mb-4">
                                    Your cart is empty.
                                </p>

                                <Link
                                    to="/shop"
                                    className="bg-black text-white px-6 py-3 rounded-full inline-block"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-5 max-h-72 overflow-y-auto">

                                    {cart.map((item, index) => (
                                        <div
                                            key={item.id || index}
                                            className="flex items-center gap-4"
                                        >
                                            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold truncate">
                                                    {item.name}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    Qty: {item.quantity}
                                                </p>

                                                <p className="font-semibold mt-1">
                                                    ₹{item.price * item.quantity}
                                                </p>
                                            </div>
                                        </div>
                                    ))}

                                </div>

                                <div className="border-t my-6"></div>

                                <div className="space-y-4">

                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span>₹{subtotal}</span>
                                    </div>

                                    <div className="flex justify-between text-gray-600">
                                        <span>Delivery Fee</span>
                                        <span>₹{deliveryFee}</span>
                                    </div>

                                    <div className="border-t pt-4 flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span>₹{total}</span>
                                    </div>

                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-black text-white py-4 rounded-full font-semibold mt-7 hover:bg-gray-800 transition"
                                >
                                    {paymentMethod === "COD"
                                        ? "Place Order"
                                        : `Demo Pay ₹${total}`}
                                </button>

                                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mt-4">
                                    <FaLock />
                                    <span>Secure Demo Checkout</span>
                                </div>

                                <Link
                                    to="/cart"
                                    className="flex items-center justify-center gap-2 mt-5 text-gray-600 hover:text-black"
                                >
                                    <FaArrowLeft />
                                    Back to Cart
                                </Link>

                            </>
                        )}

                    </div>
                </div>

            </form>
        </div>
    );
};

export default Checkout;