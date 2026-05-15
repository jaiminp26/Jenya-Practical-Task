import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../redux/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      dispatch(clearCart());
    }
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              Your cart is empty
            </h3>
            <p className="text-gray-600 mb-6">
              Start shopping to add items to your cart
            </p>
            <button
              onClick={() => navigate("/home")}
              className="px-6 py-3 bg-red-500 text-white rounded hover:bg-red-600 transition-colors font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-md p-6 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left p-4">Product</th>
                        <th className="text-center p-4">Price</th>
                        <th className="text-center p-4">Quantity</th>
                        <th className="text-center p-4">Total</th>
                        <th className="text-center p-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id} className="border-b border-gray-200">
                          <td className="p-4">
                            <div className="flex gap-4 items-center">
                              <img
                                src={item.thumbnail || item.image}
                                alt={item.title}
                                className="w-20 h-20 object-cover rounded"
                              />
                              <div>
                                <strong className="text-gray-800">
                                  {item.title}
                                </strong>
                                <p className="text-sm text-gray-600 mt-1">
                                  {item.description?.substring(0, 50)}...
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="text-center p-4">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="text-center p-4">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                handleUpdateQuantity(
                                  item.id,
                                  parseInt(e.target.value),
                                )
                              }
                              className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                            />
                          </td>
                          <td className="text-center p-4">
                            ${(item.price * item.quantity).toFixed(2)}
                          </td>
                          <td className="text-center p-4">
                            <button
                              onClick={() => handleRemoveItem(item.id)}
                              className="px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors font-semibold"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cart Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h3 className="mb-4 text-lg font-bold text-red-500">
                    Order Summary
                  </h3>
                  <div className="flex justify-between mb-4 pb-4 border-b border-gray-300">
                    <span className="text-gray-700">Subtotal:</span>
                    <span className="font-semibold">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between mb-4 pb-4 border-b border-gray-300">
                    <span className="text-gray-700">Items:</span>
                    <span className="font-semibold">{totalItems}</span>
                  </div>
                  <div className="flex justify-between mb-6 text-lg font-bold text-red-500">
                    <span>Total:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() =>
                      alert("Checkout functionality would be implemented here!")
                    }
                    className="w-full py-3 bg-red-500 text-white rounded hover:bg-red-600 transition-colors font-semibold mb-2"
                  >
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={() => navigate("/home")}
                    className="w-full py-3 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors font-semibold mb-2"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={handleClearCart}
                    className="w-full py-3 bg-red-700 text-white rounded hover:bg-red-800 transition-colors font-semibold"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
