import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearError } from "../redux/slices/authSlice";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!credentials.username || !credentials.password) {
      alert("Please fill in all fields");
      return;
    }

    dispatch(loginUser(credentials));
  };

  const handleDemoLogin = () => {
    setCredentials({
      username: "emilys",
      password: "emilyspass",
    });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-red-500 to-teal-500">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
        <h1 className="mb-6 text-center text-3xl font-bold text-red-500">
          Login
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded border border-red-400 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="username"
              className="block mb-2 font-semibold text-gray-700"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              placeholder="Enter username"
              disabled={loading}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-500 transition-colors disabled:bg-gray-200"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block mb-2 font-semibold text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter password"
              disabled={loading}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-500 transition-colors disabled:bg-gray-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-500 text-white rounded font-semibold hover:bg-red-600 disabled:bg-gray-400 transition-colors disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="mb-4 text-gray-600 text-sm">
            Demo Credentials (Username: emilys, Password: emilyspass)
          </p>
          <button
            type="button"
            className="w-full py-3 bg-teal-500 text-white rounded font-semibold hover:bg-teal-600 disabled:bg-gray-400 transition-colors disabled:cursor-not-allowed"
            onClick={handleDemoLogin}
            disabled={loading}
          >
            Use Demo Credentials
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
