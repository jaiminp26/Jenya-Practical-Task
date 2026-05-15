import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cartCount = useSelector((state) => state.cart.items.length);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleLogoClick = () => {
    if (isAuthenticated) {
      navigate("/home");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-red-500 text-white px-8 py-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div
          className="text-2xl font-bold cursor-pointer hover:opacity-80 transition-opacity"
          onClick={handleLogoClick}
        >
          🛍️ E-Commerce
        </div>

        {isAuthenticated && (
          <div className="flex gap-8 items-center">
            <span className="text-sm">Welcome, {user?.firstName}!</span>
            <a
              className="cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-2"
              onClick={() => navigate("/cart")}
            >
              🛒 Cart
              {cartCount > 0 && (
                <span className="inline-block px-2 py-1 bg-teal-500 text-white text-xs font-bold rounded-full">
                  {cartCount}
                </span>
              )}
            </a>
            <button
              className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition-colors font-semibold"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
