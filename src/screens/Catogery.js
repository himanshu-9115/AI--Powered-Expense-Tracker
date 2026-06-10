// Model Screen
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import tailwind from "twrnc";


const Categories = [
  { name: "Food & Dining", color: "#FF5722", icon: "🍔" },           
  { name: "Housing", color: "#2E7D32", icon: "🏠" },                 
  { name: "Transportation", color: "#0288D1", icon: "🚇" },          
  { name: "Entertainment", color: "#E50914", icon: "📺" },           
  { name: "Utilities", color: "#FFD600", icon: "💡" },               
  { name: "Phone", color: "#1976D2", icon: "📱" },                   
  { name: "Withdraw", color: "#00E676", icon: "🏧" },                
  { name: "Family", color: "#EC407A", icon: "👨‍👩‍👧‍👦" },                  
  { name: "CreditCard", color: "#78909C", icon: "💳" },              
  { name: "Education", color: "#8E24AA", icon: "📚" },               
  { name: "Nature & Environment", color: "#4CAF50", icon: "🌱" },    
  { name: "Medical", color: "#00BFA5", icon: "🏥" },                  
  { name: "Insurance", color: "#7E57C2", icon: "❤️‍🔥" },                 
  { name: "Science & Space", color: "#0D47A1", icon: "🔭" },         
  { name: "Crafting & DIY", color: "#FFB300", icon: "📐" },           
  { name: "Artificial Intelligence", color: "#00E5FF", icon: "🧠" },  
];


const Catogery = ({ route }) => {
  const navigation = useNavigation();

  const handleSelectedCatogery = (selectedItem) => {
    console.log("Select Catogery", selectedItem);
    
    
    if (route.params?.onSelectCategory) {
      route.params.onSelectCategory(selectedItem);
    }
    
    navigation.goBack();
  };

  const renderItem = ({ item }) => {
    return (
      <Pressable
        onPress={() => handleSelectedCatogery(item)}
        style={tailwind`flex-1 items-center m-2 p-5 bg-white rounded-xl border border-gray-300 shadow-sm`}
      >
        <Text style={tailwind`text-xl`}>{item.icon}</Text>
        <Text style={tailwind`text-base font-bold text-gray-600`}>
          {item.name}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={tailwind`flex-1 bg-gray-50`}>
      <View style={tailwind`p-4`}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={tailwind`text-2xl font-bold`}>X</Text>
        </Pressable>

        <Text style={tailwind`text-3xl font-bold text-black mt-2`}>
          Select Category
        </Text>
        <Text style={tailwind`text-sm font-bold text-gray-600 mb-2`}>
          Select Category that best describes what you spent money on
        </Text>
      </View>

     
      <FlatList
  data={Categories} 
  renderItem={renderItem}
  keyExtractor={(item) => item.name}
  numColumns={2}
  contentContainerStyle={tailwind`px-4 pb-10`} 
/>

    </View>
  );
};

export default Catogery;

const styles = StyleSheet.create({});
