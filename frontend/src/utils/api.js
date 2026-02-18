// API utility for handling authenticated requests

const API_BASE_URL = "http://localhost:8000";

/**
 * Get the stored auth token
 */
export const getToken = () => localStorage.getItem("access_token");

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => !!getToken();

/**
 * Clear auth tokens (logout)
 */
export const clearAuth = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("token_type");
};

/**
 * Handle API response and check for auth errors
 */
const handleResponse = async (response, navigate) => {
  if (response.status === 401 || response.status === 403) {
    clearAuth();
    if (navigate) {
      navigate("/login", { 
        state: { message: "Session expired. Please login again." } 
      });
    }
    throw new Error("Authentication required");
  }
  
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.detail || "Request failed");
  }
  
  return response.json();
};

/**
 * Make authenticated API request
 */
export const apiRequest = async (endpoint, options = {}, navigate = null) => {
  const token = getToken();
  
  // If no token and this is a protected route, redirect to login
  if (!token && navigate) {
    navigate("/login", { 
      state: { message: "Please login to continue." } 
    });
    throw new Error("Authentication required");
  }
  
  const headers = {
    ...options.headers,
  };
  
  // Add Authorization header if token exists
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  
  // Add Content-Type for JSON requests (but not for FormData)
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });
  
  return handleResponse(response, navigate);
};

/**
 * POST request with JSON body
 */
export const postJSON = (endpoint, data, navigate = null) => {
  return apiRequest(endpoint, {
    method: "POST",
    body: JSON.stringify(data),
  }, navigate);
};

/**
 * POST request with FormData (for file uploads)
 */
export const postFormData = (endpoint, formData, navigate = null) => {
  return apiRequest(endpoint, {
    method: "POST",
    body: formData,
  }, navigate);
};

/**
 * GET request
 */
export const get = (endpoint, navigate = null) => {
  return apiRequest(endpoint, {
    method: "GET",
  }, navigate);
};
