// src/services/api.js
// ✅ Replace all localStorage calls with these API functions

import axios from "axios";

const BASE_URL = "http://localhost:3001/api";

// ✅ Axios instance with base URL
const api = axios.create({
  baseURL: BASE_URL,
});

// ✅ Auto-attach token to every request
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// ─────────────────────────────────────────
// AUTH APIs
// ─────────────────────────────────────────

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const logoutUser = () =>
  api.post("/auth/logout");

// ─────────────────────────────────────────
// MEDICINE APIs
// ─────────────────────────────────────────

// Get all medicines with optional search and pagination
// Usage: getMedicines({ search: "para", page: 1, limit: 3 })
export const getMedicines = (params = {}) =>
  api.get("/medicines", { params });

// Get single medicine by ID
export const getMedicineById = (id) =>
  api.get(`/medicines/${id}`);

// Add new medicine
// Usage: addMedicine({ name: "Paracetamol", stock: 100 })
export const addMedicine = (data) =>
  api.post("/medicines", data);

// Update medicine
// Usage: updateMedicine(id, { name: "Paracetamol", stock: 50 })
export const updateMedicine = (id, data) =>
  api.put(`/medicines/${id}`, data);

// Delete medicine
export const deleteMedicine = (id) =>
  api.delete(`/medicines/${id}`);

export default api;