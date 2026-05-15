import axios from "axios";

const API_URL = "https://dummyjson.com";

export const authService = {
  login: async (username, password) => {
    const response = await axios.post(`${API_URL}/auth/login`, {
      username,
      password,
    });
    return response.data;
  },
};

export const productService = {
  getProducts: async (skip = 0, limit = 10) => {
    const response = await axios.get(
      `${API_URL}/products?skip=${skip}&limit=${limit}`,
    );
    return response.data;
  },

  getProductsByCategory: async (category, skip = 0, limit = 10) => {
    const response = await axios.get(
      `${API_URL}/products/category/${category}?skip=${skip}&limit=${limit}`,
    );
    return response.data;
  },

  getCategories: async () => {
    const response = await axios.get(`${API_URL}/products/categories`);
    return response.data;
  },

  searchProducts: async (query) => {
    const response = await axios.get(`${API_URL}/products/search?q=${query}`);
    return response.data;
  },
};
