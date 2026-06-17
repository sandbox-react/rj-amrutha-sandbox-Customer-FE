
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token") || localStorage.getItem("authToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const handleResponse = (res) => res.data;

const handleError = (err) => {
  if (err?.response?.data) throw err.response.data;
  if (err?.message) throw { success: false, message: err.message };
  throw err;
};

export const getData = async (path, params = {}, opts = {}) => {
  try {
    const res = await axios.get(`${API_BASE}${path}`, {
      params,
      headers: { ...getAuthHeaders(), ...(opts.headers || {}) },
    });
    return handleResponse(res);
  } catch (e) {
    handleError(e);
  }
};

export const postData = async (path, payload = {}, opts = {}) => {
  try {
    const res = await axios.post(`${API_BASE}${path}`, payload, {
      headers: { "Content-Type": "application/json", ...getAuthHeaders(), ...(opts.headers || {}) },
      params: opts.params,
    });
    return handleResponse(res);
  } catch (e) {
    handleError(e);
  }
};

export const putData = async (path, payload = {}, opts = {}) => {
  try {
    const res = await axios.put(`${API_BASE}${path}`, payload, {
      headers: { "Content-Type": "application/json", ...getAuthHeaders(), ...(opts.headers || {}) },
      params: opts.params,
    });
    return handleResponse(res);
  } catch (e) {
    handleError(e);
  }
};

export const patchData = async (path, payload = {}, opts = {}) => {
  try {
    const res = await axios.patch(`${API_BASE}${path}`, payload, {
      headers: { "Content-Type": "application/json", ...getAuthHeaders(), ...(opts.headers || {}) },
      params: opts.params,
    });
    return handleResponse(res);
  } catch (e) {
    handleError(e);
  }
};

export const deleteData = async (path, opts = {}) => {
  try {
    const res = await axios.delete(`${API_BASE}${path}`, {
      headers: { ...getAuthHeaders(), ...(opts.headers || {}) },
      params: opts.params,
    });
    return handleResponse(res);
  } catch (e) {
    handleError(e);
  }
};

export const uploadFile = async (path, formData, opts = {}) => {
  try {
    const res = await axios.post(`${API_BASE}${path}`, formData, {
      headers: { "Content-Type": "multipart/form-data", ...getAuthHeaders(), ...(opts.headers || {}) },
      params: opts.params,
    });
    return handleResponse(res);
  } catch (e) {
    handleError(e);
  }
};
