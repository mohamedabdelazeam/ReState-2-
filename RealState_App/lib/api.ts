// API Configuration
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000/api";

// Helper function to make API requests
const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<any> => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    return data;
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  // Google Sign-In
  googleSignIn: async (email: string, name?: string, picture?: string) => {
    return apiRequest("/auth/google", {
      method: "POST",
      body: JSON.stringify({ email, name, picture }),
    });
  },

  // Sign Up
  signUp: async (email: string, password: string, name?: string) => {
    return apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    });
  },

  // Sign In
  signIn: async (email: string, password: string) => {
    return apiRequest("/auth/signin", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  // Verify Token
  verifyToken: async (token: string) => {
    return apiRequest("/auth/verify", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

// Units API
export const unitsAPI = {
  // Get all units
  getAll: async (filters?: {
    projectId?: string;
    type?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    search?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (filters?.projectId) queryParams.append("projectId", filters.projectId);
    if (filters?.type) queryParams.append("type", filters.type);
    if (filters?.status) queryParams.append("status", filters.status);
    if (filters?.minPrice) queryParams.append("minPrice", filters.minPrice.toString());
    if (filters?.maxPrice) queryParams.append("maxPrice", filters.maxPrice.toString());
    if (filters?.bedrooms) queryParams.append("bedrooms", filters.bedrooms.toString());
    if (filters?.search) queryParams.append("search", filters.search);

    const queryString = queryParams.toString();
    return apiRequest(`/units${queryString ? `?${queryString}` : ""}`);
  },

  // Get single unit
  getById: async (id: string) => {
    return apiRequest(`/units/${id}`);
  },
};

// Developers API
export const developersAPI = {
  // Get all developers
  getAll: async (search?: string) => {
    const queryString = search ? `?search=${search}` : "";
    return apiRequest(`/developers${queryString}`);
  },

  // Get single developer
  getById: async (id: string) => {
    return apiRequest(`/developers/${id}`);
  },
};

// Zones API
export const zonesAPI = {
  // Get all zones
  getAll: async (filters?: { city?: string; search?: string }) => {
    const queryParams = new URLSearchParams();
    if (filters?.city) queryParams.append("city", filters.city);
    if (filters?.search) queryParams.append("search", filters.search);

    const queryString = queryParams.toString();
    return apiRequest(`/zones${queryString ? `?${queryString}` : ""}`);
  },

  // Get single zone
  getById: async (id: string) => {
    return apiRequest(`/zones/${id}`);
  },
};

// Projects API
export const projectsAPI = {
  // Get all projects
  getAll: async (filters?: {
    developerId?: string;
    zoneId?: string;
    status?: string;
    search?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (filters?.developerId) queryParams.append("developerId", filters.developerId);
    if (filters?.zoneId) queryParams.append("zoneId", filters.zoneId);
    if (filters?.status) queryParams.append("status", filters.status);
    if (filters?.search) queryParams.append("search", filters.search);

    const queryString = queryParams.toString();
    return apiRequest(`/projects${queryString ? `?${queryString}` : ""}`);
  },

  // Get single project
  getById: async (id: string) => {
    return apiRequest(`/projects/${id}`);
  },
};

