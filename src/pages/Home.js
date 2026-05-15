import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchProducts,
  fetchCategories,
  setCurrentPage,
  setSelectedCategory,
} from "../redux/slices/productsSlice";
import { addToCart } from "../redux/slices/cartSlice";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const {
    products,
    categories,
    totalProducts,
    loading,
    error,
    currentPage,
    limit,
    selectedCategory,
  } = useSelector((state) => state.products);

  const [addedToCart, setAddedToCart] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Fetch categories on mount
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }

    // Fetch products
    const skip = (currentPage - 1) * limit;
    dispatch(
      fetchProducts({
        skip,
        limit,
        category: selectedCategory,
      }),
    );
  }, [
    dispatch,
    currentPage,
    limit,
    selectedCategory,
    isAuthenticated,
    navigate,
    categories.length,
  ]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setAddedToCart((prev) => [...prev, product.id]);

    // Reset the added state after 2 seconds
    setTimeout(() => {
      setAddedToCart((prev) => prev.filter((id) => id !== product.id));
    }, 2000);
  };

  const handleCategoryChange = (e) => {
    dispatch(setSelectedCategory(e.target.value));
  };

  const totalPages = Math.ceil(totalProducts / limit);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      dispatch(setCurrentPage(currentPage - 1));
      window.scrollTo(0, 0);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      dispatch(setCurrentPage(currentPage + 1));
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Sidebar with Filters */}
      <div className="md:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
          <h3 className="mb-4 text-lg font-bold text-red-500">Categories</h3>
          <div className="mb-3">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="category"
                value=""
                checked={selectedCategory === ""}
                onChange={handleCategoryChange}
                className="mr-3 accent-red-500"
              />
              <span className="text-sm">All Categories</span>
            </label>
          </div>
          {categories.map((category) => (
            <div key={category.slug} className="mb-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={category.slug}
                  checked={selectedCategory === category.slug}
                  onChange={handleCategoryChange}
                  className="mr-3 accent-red-500"
                />
                <span className="text-sm">{category.name}</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <div className="md:col-span-3">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Products</h2>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded border border-red-400 mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center min-h-96">
            <div className="border-4 border-gray-200 border-t-red-500 rounded-full w-10 h-10 animate-spin"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No products found
            </h3>
            <p className="text-gray-600">Try selecting a different category</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  isAdded={addedToCart.includes(product.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 bg-white text-gray-800 rounded hover:bg-red-500 hover:text-white hover:border-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => dispatch(setCurrentPage(page))}
                    className={`px-4 py-2 border rounded transition-all ${
                      currentPage === page
                        ? "bg-red-500 text-white border-red-500"
                        : "border-gray-300 bg-white text-gray-800 hover:bg-red-500 hover:text-white hover:border-red-500"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 bg-white text-gray-800 rounded hover:bg-red-500 hover:text-white hover:border-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
