import { Alert,Pressable, ScrollView, StyleSheet, Text,TextInput,View,
} from "react-native";
import { useNavigation } from '@react-navigation/native'; 
import { useState, useEffect } from "react";
import tailwind from "twrnc";
import React from 'react';
import Catogery from "./Catogery";

import { useExpenses } from "../../context/ExpenseContext"; 

const Create = ({ route }) => { 
  const navigation = useNavigation(); 
  const { addExpense } = useExpenses();

  const [amount, setAmount] = useState(""); 
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState({}); 

  useEffect(() => {
    if (route.params?.category) { 
      console.log("params received:", route.params.category);
      setCategory(route.params.category);
    }
  }, [route.params?.category]); 

  const handleAddExpense = () => {
    if (!amount || !title || !category?.name) {
      console.log("All fields are required");
      alert("All fields are required");
      return;
    }
    console.log("amount", amount);
    console.log("title", title);
    console.log("category", category.name);

    addExpense({
      title: title,
      amount: amount,
      category: category
    });

   
    setAmount("");   
    setTitle("");    
    setCategory({}); 

    navigation.navigate("Home"); 
  }; 

  const handleCatogeryInput = () => {
    navigation.navigate("Catogery", {
      onSelectCategory: (selectedItem) => {
        console.log("Category chosen from callback:", selectedItem);
        setCategory(selectedItem);
      }
    });
  };

  return (
    <View style={tailwind`flex-1 bg-white`}>
      <ScrollView contentContainerStyle={tailwind`p-5`}>
        {/* Header section */}
        <Text style={tailwind`text-3xl font-bold text-black`}>
          Add new expense
        </Text>
        <Text style={tailwind`text-base text-gray-600 mt-1 mb-5`}>
          Enter the details of your expense to help you track your spending
        </Text>

        {/* Expense Form Section */}
        <View style={tailwind`mb-4`}>
          <Text style={tailwind`text-lg font-semibold text-gray-700 mb-2`}>
            Enter Amount
          </Text>
          <TextInput
            placeholder="00"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            style={tailwind`border-2 border-gray-500 p-4 rounded-xl text-black`}
          />
        </View>

        {/* Title Input */}
        <View style={tailwind`mb-4`}>
          <Text style={tailwind`text-lg font-semibold text-gray-700 mb-2`}>
            Title
          </Text>
          <TextInput
            placeholder="What was it for ?"
            value={title}
            onChangeText={setTitle}
            style={tailwind`border-2 border-gray-500 p-4 rounded-xl text-black`}
          />
        </View>

        {/* Category Input */}
        <View style={tailwind`mb-5`}>
          <Text style={tailwind`text-3xl font-semibold text-gray-600 mb-2`}>Category</Text>
          <Pressable 
            onPress={handleCatogeryInput}
            style={tailwind`border border-gray-400 p-4 rounded-xl flex-row justify-between items-center`}>
            <View style={tailwind`flex-row items-center`}>
              <Text style={tailwind`text-2xl mr-3`}>{category.icon || "🍔"}</Text> 
              <Text style={tailwind`text-2xl font-semibold`}>{category.name || "Food"}</Text>
            </View>
            <Text style={tailwind`text-2xl`}>&gt;</Text>
          </Pressable>
        </View>

        {/* Footer Section */}
        <Pressable
          style={tailwind`bg-black p-6 rounded-lg mt-8`}
          onPress={handleAddExpense}
        >
          <Text style={tailwind`text-white text-center text-lg font-bold`}>
            Add Expense
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({});
