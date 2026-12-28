import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user || user.email?.toLowerCase() !== email.trim().toLowerCase()) {
      setError("No account found with this email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ ...user, password }));
    setMessage("Password updated successfully. You can now sign in.");
    setTimeout(() => navigate("/signin"), 1400);
  };

  return (
    <section className="min-h-[65vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="block text-center text-4xl font-extrabold mb-8">SHOP.CO</Link>
        <h1 className="text-3xl font-bold text-center">Reset Password</h1>
        <p className="text-gray-500 text-center mt-2 mb-8">Enter your registered email and choose a new password.</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div><label className="block text-sm font-semibold mb-2">Email Address</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter registered email" className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black" /></div>
          <div><label className="block text-sm font-semibold mb-2">New Password</label><input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter new password" className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black" /></div>
          <div><label className="block text-sm font-semibold mb-2">Confirm New Password</label><input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm new password" className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black" /></div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-700">{message}</p>}
          <button className="w-full bg-black text-white rounded-full py-3 font-semibold hover:bg-gray-800">Update Password</button>
        </form>
        <p className="text-center text-sm mt-6"><Link to="/signin" className="underline font-semibold">Back to Sign In</Link></p>
        <p className="text-xs text-gray-400 text-center mt-5">Demo frontend only: this changes the password stored in this browser. No email or OTP is sent.</p>
      </div>
    </section>
  );
}
