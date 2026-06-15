// src/services/api.js
import axios from "axios";

// Use environment variable if available, otherwise default to localhost
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Auth API
export const authApi = {
  login: (credentials) => api.post("/login", credentials),
  register: (userData) => api.post("/register", userData),
  getCurrentUser: () => api.get("/me"),
};

export const getRecipeImageUrl = (imageUrl) => {
  if (!imageUrl) return null;
  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  const backendApiUrl =
    import.meta.env.VITE_API_URL || "http://localhost:8000/api";
  const backendBaseUrl = backendApiUrl.replace(/\/api\/?$/, "");

  return `${backendBaseUrl}${imageUrl}`;
};

// Mock data for development
const mockRecipes = [
  {
    id: 1,
    title: "Classic Margherita Pizza",
    description:
      "A simple yet delicious traditional Italian pizza with fresh ingredients.",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600",
  },
  {
    id: 2,
    title: "Chocolate Chip Cookies",
    description:
      "Soft and chewy chocolate chip cookies that everyone will love.",
    prepTime: 15,
    cookTime: 10,
    servings: 24,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
  },
  // Add more mock recipes as needed
];

// Recipes API with mock fallback
export const recipesApi = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get("/recipes", { params });
      return response;
    } catch (error) {
      console.warn("Using mock data due to API error:", error.message);
      return { data: [...mockRecipes] }; // Return mock data in the same format as the API
    }
  },
  getById: async (id) => {
    try {
      const response = await api.get(`/recipes/${id}`);
      return response;
    } catch (error) {
      console.warn("Using mock data due to API error:", error.message);
      const recipe = mockRecipes.find((r) => r.id === Number(id));
      return { data: recipe || null };
    }
  },
  create: (data) => api.post("/recipes", data),
  update: (id, data) => api.put(`/recipes/${id}`, data),
  delete: (id) => api.delete(`/recipes/${id}`),
  search: async (query, filters = {}) => {
    try {
      const response = await api.get("/recipes/search", {
        params: { q: query, ...filters },
      });
      return response;
    } catch (error) {
      console.warn("Using mock data for search:", error.message);
      const filtered = mockRecipes.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query.toLowerCase()) ||
          recipe.description.toLowerCase().includes(query.toLowerCase()),
      );
      return { data: filtered };
    }
  },
  rate: (id, rating) => api.post(`/recipes/${id}/rate`, { rating }),
  getComments: (id) => api.get(`/recipes/${id}/comments`),
  addComment: (id, content) => api.post(`/recipes/${id}/comment`, { content }),
  uploadImage: (id, file) => {
    const formData = new FormData();
    formData.append("image", file);
    // Use raw axios.post to avoid instance default JSON header interfering
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    return axios.post(`${API_URL}/recipes/${id}/image`, formData, { headers });
  },
};

// Categories API
export const categoriesApi = {
  getAll: () => api.get("/categories"),
  getRecipes: (categoryId) => api.get(`/categories/${categoryId}/recipes`),
};

// Favorites API
export const favoritesApi = {
  getAll: () => api.get("/favorites"),
  add: (recipeId) => api.post("/favorites", { recipeId }),
  remove: (recipeId) => api.delete(`/favorites/${recipeId}`),
  check: (recipeId) => api.get(`/favorites/check/${recipeId}`),
};

// Users API (admin)
export const usersApi = {
  getAll: () => api.get("/users"),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
};

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle specific status codes
      switch (error.response.status) {
        case 401:
          // Handle unauthorized access
          localStorage.removeItem("token");
          window.location.href = "/login";
          break;
        case 404:
          console.error("Resource not found:", error.config.url);
          break;
        case 500:
          console.error("Server error:", error.response.data);
          break;
        default:
          console.error("API Error:", error.response.data);
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error("No response received:", error.request);
    } else {
      // Something happened in setting up the request
      console.error("Request error:", error.message);
    }
    return Promise.reject(error);
  },
);

export default api;
