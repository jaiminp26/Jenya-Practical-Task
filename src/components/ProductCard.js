import React from "react";

const ProductCard = ({ product, onAddToCart, isAdded }) => {
  // Generate star rating display
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    return (
      <>
        {"★".repeat(fullStars)}
        {hasHalfStar && "½"}
        {"☆".repeat(5 - Math.ceil(rating))}
      </>
    );
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow hover:transform hover:scale-105 duration-300 flex flex-col">
      <img
        src={product.thumbnail || product.image}
        alt={product.title}
        className="w-full h-48 object-cover bg-gray-100"
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/250x200?text=" +
            encodeURIComponent(product.title);
        }}
      />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-base font-semibold text-gray-800 mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
          <span className="text-yellow-400">{renderStars(product.rating)}</span>
          <span>({product.rating}/5)</span>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-2xl font-bold text-red-500">
            ${product.price.toFixed(2)}
          </span>
          <button
            className={`px-3 py-2 rounded font-semibold text-sm transition-colors ${
              isAdded
                ? "bg-green-500 text-white"
                : "bg-teal-500 text-white hover:bg-teal-600"
            }`}
            onClick={() => onAddToCart(product)}
          >
            {isAdded ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
