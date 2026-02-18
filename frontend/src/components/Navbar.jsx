import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { isAuthenticated, clearAuth } from "../utils/api";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(isAuthenticated());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update login state when location changes (e.g., after login/logout)
  useEffect(() => {
    setLoggedIn(isAuthenticated());
  }, [location]);

  const handleLogout = () => {
    clearAuth();
    setLoggedIn(false);
    setIsMenuOpen(false);
    navigate("/", { state: { message: "Logged out successfully" } });
  };

  const navLinks = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Generate", path: "/generate", icon: "✨" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-rose-50/90 backdrop-blur-xl shadow-lg shadow-green-900/10"
          : "bg-rose-50"
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo - Positioned to the left */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="relative">
              <span className="text-3xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
                🍳
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold bg-gradient-to-r from-green-800 via-green-600 to-emerald-500 bg-clip-text text-transparent">
                RecipeMaker
              </span>
              <span className="text-[9px] text-green-600/60 font-medium tracking-wider uppercase -mt-0.5 hidden sm:block">
                Cook Smarter
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1 bg-green-800/8 rounded-full px-1.5 py-1 border border-green-700/15">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-1.5
                    ${isActive(link.path)
                      ? "bg-green-700/15 text-green-800"
                      : "text-green-700/70 hover:text-green-800 hover:bg-green-700/8"
                    }`}
                >
                  <span className="text-sm">{link.icon}</span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            {loggedIn ? (
              <button
                onClick={handleLogout}
                className="px-5 py-2 text-sm font-semibold rounded-full
                           text-white bg-gradient-to-r from-orange-400 via-pink-500 to-rose-500
                           hover:shadow-lg hover:shadow-pink-300/25 hover:-translate-y-0.5
                           transition-all duration-300"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2 text-sm font-semibold rounded-full
                             text-green-700 hover:text-green-800
                             hover:bg-green-800/10
                             transition-all duration-300"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="px-5 py-2 text-sm font-semibold rounded-full
                             text-white bg-gradient-to-r from-orange-400 via-pink-500 to-rose-500
                             hover:shadow-lg hover:shadow-pink-300/25 hover:-translate-y-0.5
                             transition-all duration-300"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-green-700 hover:bg-green-800/10 transition-all"
            aria-label="Toggle menu"
          >
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${isMenuOpen ? "rotate-90" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-out ${
            isMenuOpen ? "max-h-64 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2
                  ${isActive(link.path)
                    ? "bg-green-700/15 text-green-800"
                    : "text-green-700/70 hover:text-green-800 hover:bg-green-700/8"
                  }`}
              >
                <span>{link.icon}</span>
                {link.name}
              </Link>
            ))}
            
            <div className="flex gap-2 mt-2 pt-2 border-t border-green-700/10">
              {loggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-center rounded-lg
                             text-white bg-gradient-to-r from-orange-400 via-pink-500 to-rose-500 transition"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-center rounded-lg
                               text-green-700 hover:bg-green-800/10 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-center rounded-lg
                               text-white bg-gradient-to-r from-orange-400 via-pink-500 to-rose-500 transition"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
