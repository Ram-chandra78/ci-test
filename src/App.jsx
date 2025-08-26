import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, User } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      alert("✅ Login Successful!");
    } else {
      alert("❌ Invalid Username or Password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-md p-10 bg-white rounded-3xl shadow-2xl border border-gray-200"
      >
        {/* Logo / Title */}
        <div className="flex flex-col items-center mb-10">
          <div className="bg-indigo-600 rounded-full p-3 mb-3 shadow-lg">
            <User className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-500 text-base">Sign in to your account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-7">
          {/* Username */}
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-indigo-400" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm hover:border-indigo-400"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-indigo-400" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm hover:border-indigo-400"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-md hover:scale-105 hover:bg-gradient-to-r hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-between mt-8">
          <a
            href="#"
            className="text-sm text-indigo-600 hover:underline transition-all"
          >
            Forgot Password?
          </a>
          <p className="text-sm text-gray-500">
            Don’t have an account?{" "}
            <a href="#" className="text-indigo-600 hover:underline font-medium">
              Sign Up
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
