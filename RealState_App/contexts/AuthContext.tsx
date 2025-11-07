import { authAPI } from "@/lib/api";
import { storage } from "@/lib/storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const savedToken = await storage.getToken();
      const savedUser = await storage.getUser();

      if (savedToken && savedUser) {
        // Verify token
        try {
          const response = await authAPI.verifyToken(savedToken);
          if (response.success) {
            setToken(savedToken);
            setUser(response.user);
          } else {
            // Token invalid, clear storage
            await storage.clearAll();
          }
        } catch (error) {
          // Token verification failed
          await storage.clearAll();
        }
      }
    } catch (error) {
      console.error("Auth check error:", error);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const response = await authAPI.signIn(email, password);
      if (response.success) {
        setToken(response.token);
        setUser(response.user);
        await storage.saveToken(response.token);
        await storage.saveUser(response.user);
      }
    } catch (error: any) {
      console.error("Sign in error:", error);
      throw error;
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    try {
      const response = await authAPI.signUp(email, password, name);
      if (response.success) {
        setToken(response.token);
        setUser(response.user);
        await storage.saveToken(response.token);
        await storage.saveUser(response.user);
      }
    } catch (error: any) {
      console.error("Sign up error:", error);
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    try {
      // Simulate Google login - in production, use Google OAuth
      // For now, we'll use a mock email for demo
      const mockEmail = `user${Date.now()}@example.com`;
      const mockName = "Google User";
      
      const response = await authAPI.googleSignIn(mockEmail, mockName);
      if (response.success) {
        setToken(response.token);
        setUser(response.user);
        await storage.saveToken(response.token);
        await storage.saveUser(response.user);
      }
    } catch (error: any) {
      console.error("Google sign in error:", error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await storage.clearAll();
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const value: AuthContextType = {
    user,
    token,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
