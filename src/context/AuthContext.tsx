"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface User {
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;

  login: (
    email: string,
    role: string
  ) => void;

  logout: () => void;
}

const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  // Load user once

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      const parsedUser =
        JSON.parse(storedUser);

      // Delay avoids React warning

      setTimeout(() => {
        setUser(parsedUser);
        setLoading(false);
      }, 0);

    } else {
      setLoading(false);
    }

  }, []);

  const login = (
    email: string,
    role: string
  ) => {

    const userData = {
      email,
      role,
    };

    setUser(userData);

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );
  };

  const logout = () => {

    setUser(null);

    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {

  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};