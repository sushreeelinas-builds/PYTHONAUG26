import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch logged-in user profile
  const getProfile = async () => {
    try {
      const response = await api.get("/profile/");

      const profile = response.data.data || response.data;

      setUser(profile);

      return profile;
    } catch (error) {
      console.error("Profile error:", error);
      throw error;
    }
  };

  // Login
  const login = async (formData) => {
    const response = await api.post("/login/", formData);

    if (!response.data.status || !response.data.token) {
      throw new Error(
        response.data.message || "Login failed"
      );
    }

    const receivedToken = response.data.token;

    localStorage.setItem("token", receivedToken);

    setToken(receivedToken);

    if (response.data.data) {
      setUser(response.data.data);
    }

    return response.data;
  };

  // Register
  const register = async (formData) => {
    const response = await api.post("/register/", formData);

    return response.data;
  };

  // Logout
  const logout = async () => {
    try {
      await api.post("/logout/");
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("token");

      setToken(null);
      setUser(null);
    }
  };

  // Load profile when token exists
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          await getProfile();
        } catch (error) {
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        }
      }

      setLoading(false);
    };

    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        login,
        register,
        logout,
        getProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);