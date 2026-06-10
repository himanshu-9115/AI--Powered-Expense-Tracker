import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const user = await AsyncStorage.getItem("currentUser");

    if (user) {
      setCurrentUser(JSON.parse(user));
    }

    setLoading(false);
  };

  const register = async (name, email, password) => {
    const users =
      JSON.parse(await AsyncStorage.getItem("users")) || [];

    const exists = users.find((u) => u.email === email);

    if (exists) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
    };

    users.push(newUser);

    await AsyncStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    await AsyncStorage.setItem(
      "currentUser",
      JSON.stringify(newUser)
    );

    setCurrentUser(newUser);

    return { success: true };
  };

  const login = async (email, password) => {
    const users =
      JSON.parse(await AsyncStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid credentials",
      };
    }

    await AsyncStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    setCurrentUser(user);

    return { success: true };
  };

  const logout = async () => {
    await AsyncStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        register,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);