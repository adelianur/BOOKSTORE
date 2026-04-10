import axios from "axios";

// Ganti BASE_URL sesuai URL Laravel kamu
const BASE_URL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Otomatis sisipkan token dari localStorage ke setiap request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Tangani error global (misal token expired → logout)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ─── AUTH ────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post("/register", data),
  login: (data) => api.post("/login", data),
  logout: () => api.post("/logout"),
};

// ─── CATEGORIES ──────────────────────────────────────
export const categoryAPI = {
  getAll: () => api.get("/category"),
  create: (data) => api.post("/category", data),
  update: (id, data) => api.put(`/category/${id}`, data),
  delete: (id) => api.delete(`/category/${id}`),
};

// ─── BOOKS ───────────────────────────────────────────
export const bookAPI = {
  getAll: (params) => api.get("book", { params }),
  getById: (id) => api.get(`book/${id}`),
  create: (data) => api.post("book", data, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, data) => api.post(`book/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } }),
  delete: (id) => api.delete(`book/${id}`),
};

// ─── USERS ───────────────────────────────────────────
export const userAPI = {
  getAll: () => api.get("/users"),
};

// ─── ORDERS ──────────────────────────────────────────
export const orderAPI = {
  getAll: () => api.get("/order"),
  // getMyOrders: () => api.get("/order/my"),
  create: (data) => api.post("/order", data),
  // updateStatus: (id, status) => api.put(`/order/${id}/status`, { status }),
};

// ─── CONTACT ─────────────────────────────────────────
export const contactAPI = {
  send: (data) => api.post("/message", data),
};

export default api;
