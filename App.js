import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import AppNavigator from "./navigation/AppNavigator";
import AuthNavigator from "./navigation/AuthNavigator";

import { ExpenseProvider } from "./context/ExpenseContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

function RootNavigation() {
  const { currentUser } = useAuth();

  return (
    <NavigationContainer>
      {currentUser ? (
        <ExpenseProvider>
          <AppNavigator />
        </ExpenseProvider>
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RootNavigation />
    </AuthProvider>
  );
}