import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../src/screens/Home";
import Create from "../src/screens/Create";
import Insights from "../src/screens/Insights";
import Catogery from "../src/screens/Catogery";
import Ai from "../src/screens/Ai";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MyTab() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={Home} />

      <Tab.Screen name="Create" component={Create} />

      <Tab.Screen name="Insights" component={Insights} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="BottomTabs" component={MyTab} />

      <Stack.Screen
        name="Catogery"
        component={Catogery}
        options={{
          presentation: "modal",
        }}
      />

      <Stack.Screen
        name="Ai"
        component={Ai}
        options={{
          headerShown: true,
          title: "AI Expense Advisor",
        }}
      />
    </Stack.Navigator>
  );
}
