import { StyleSheet, Text, View, Pressable, Alert, Platform } from "react-native";
import React from "react";
import tailwind from "twrnc";
import { useExpenses } from "../context/ExpenseContext"; 

const ExpenseItemCard = ({ item }) => {
  const { deleteExpense } = useExpenses(); 

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      const confirmWeb = window.confirm(`Are you sure you want to delete "${item.title}"?`);
      if (confirmWeb) {
        deleteExpense(item.id);
      }
    } else {
      Alert.alert(
        "Delete Expense",
        `Are you sure you want to delete "${item.title}"?`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Delete", style: "destructive", onPress: () => deleteExpense(item.id) }
        ]
      );
    }
  };

  
  return (
    <View
      style={tailwind`bg-white rounded-2xl mx-5 p-4 mb-3 flex-row justify-between items-center shadow-sm`}
    >
      <View style={tailwind`flex-row items-center flex-1`}>
        <View
          style={tailwind`w-14 h-14 rounded-2xl bg-gray-200 justify-center items-center mr-4`}
        >
          <Text style={tailwind`text-2xl`}>{item.icon}</Text>
        </View>
        
        <View style={tailwind`flex-1`}>
          <Text style={tailwind`text-base font-bold text-gray-800`}>
            {item.title}
          </Text>

          <View
            style={[
              tailwind`mt-1 px-2 py-1 rounded-lg self-start rounded-2xl`,
              { backgroundColor: item.color || '#E5E7EB' }
            ]}
          >
            <Text style={tailwind`font-bold text-xs text-white`}>
              {item.category}
            </Text>
          </View>
        </View>
      </View>

      <View style={tailwind`flex-row items-center`}>
        <View style={tailwind`items-end mr-4`}>
          <Text style={tailwind`text-base font-bold text-black`}>Rs {item.amount}</Text>
          <Text style={tailwind`text-xs text-gray-500 mt-1`}>{item.date}</Text>
        </View>

        <Pressable 
          onPress={handleDelete}
          style={tailwind`p-3 bg-red-50 rounded-xl active:bg-red-100`}
        >
          <Text style={tailwind`text-lg`}>❌</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ExpenseItemCard;

