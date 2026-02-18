import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!username || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Signup failed");
      }

      // Signup successful - redirect to login
      navigate("/login", { state: { message: "Account created successfully! Please login." } });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 via-rose-50 to-green-100 px-4">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 mb-8 group">
        <span className="text-4xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
          🍳
        </span>
        <span className="text-2xl font-extrabold bg-gradient-to-r from-green-800 via-green-600 to-emerald-500 bg-clip-text text-transparent">
          RecipeMaker
        </span>
      </Link>

      {/* Signup Card */}
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-10 border border-white/50">
        <h2 className="text-4xl font-extrabold text-green-900 text-center mb-3">
          Create Account
        </h2>
        <p className="text-green-700 text-center mb-10 text-lg">
          Join us and start cooking smarter
        </p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-base text-center animate-fadeIn">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username Input */}
          <div>
            <label className="block text-green-800 font-semibold mb-2 text-base">
              Username
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600 text-xl">
                👤
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-14 pr-5 py-4 bg-white/80 border border-green-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent
                           text-green-900 placeholder-green-400 transition-all duration-300 text-lg"
                placeholder="Enter your username"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-green-800 font-semibold mb-2 text-base">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600 text-xl">
                🔒
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-5 py-4 bg-white/80 border border-green-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent
                           text-green-900 placeholder-green-400 transition-all duration-300 text-lg"
                placeholder="Create a password"
              />
            </div>
          </div>

          {/* Confirm Password Input */}
          <div>
            <label className="block text-green-800 font-semibold mb-2 text-base">
              Confirm Password
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600 text-xl">
                🔐
              </span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-14 pr-5 py-4 bg-white/80 border border-green-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent
                           text-green-900 placeholder-green-400 transition-all duration-300 text-lg"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-orange-400 via-pink-500 to-rose-500
                       text-white font-semibold rounded-xl text-lg
                       hover:shadow-lg hover:shadow-pink-300/40 hover:-translate-y-0.5
                       transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                       disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Creating Account...
              </span>
            ) : (
              "Sign Up 🚀"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <span className="flex-1 h-px bg-green-200"></span>
          <span className="text-green-600 text-base">or</span>
          <span className="flex-1 h-px bg-green-200"></span>
        </div>

        {/* Login Link */}
        <p className="text-center text-green-700 text-lg">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-orange-500 hover:text-orange-600 transition-colors"
          >
            Login here
          </Link>
        </p>
      </div>

      {/* Back to Home */}
      <Link
        to="/"
        className="mt-8 text-green-700 hover:text-green-900 font-medium flex items-center gap-2 transition-colors"
      >
        <span>←</span> Back to Home
      </Link>
    </div>
  );
}
