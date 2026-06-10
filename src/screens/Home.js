import { StyleSheet, Text, View, FlatList, Pressable } from "react-native";
import React from "react";
import tailwind from "twrnc";
import EmptyList from "../../components/EmptyList";
import ExpenseItemCard from "../../components/ExpenseItemCard";
import { useExpenses } from "../../context/ExpenseContext";
import { useAuth } from "../../context/AuthContext";

const Home = () => {
  const { expenses } = useExpenses();
  const { logout, currentUser } = useAuth();

  const TotalSpent = expenses
    ? expenses.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0)
    : 0;

  return (
    <View style={tailwind`flex-1 bg-gray-50`}>

      {/* HEADER */}
      <View style={tailwind`px-5 pt-8 pb-2`}>
        <View style={tailwind`flex-row justify-between items-center`}>

          <View>
            <Text style={tailwind`font-bold text-3xl text-black`}>
              Hello 👋
            </Text>

            {/*  LOGGED IN USER HIGHLIGHT */}

            <View style={tailwind`flex-row items-center mt-1`}>
              <Text style={tailwind`text-green-600 font-bold text-lg`}>
                {currentUser?.name}
              </Text>

              <View style={tailwind`ml-2 bg-green-500 px-2 py-1 rounded-full`}>
                <Text style={tailwind`text-white text-xs font-bold`}>
                  LOGGED IN
                </Text>
              </View>
            </View>
          </View>

          {/* LOGOUT */}
          <Pressable
            onPress={logout}
            style={tailwind`bg-red-500 px-4 py-2 rounded-xl`}
          >
            <Text style={tailwind`text-white font-bold`}>
              Logout
            </Text>
          </Pressable>

        </View>

        <Text style={tailwind`text-gray-500 mt-2 text-lg`}>
          Start tracking your expenses
        </Text>
      </View>

      {/* TOTAL CARD */}
      <View style={tailwind`bg-black rounded-3xl p-8 my-4 mx-5 items-center`}>
        <Text style={tailwind`text-gray-400 text-base`}>
          Spent so far
        </Text>

        <Text style={tailwind`text-white text-4xl font-bold mt-1`}>
          ₹ {TotalSpent.toFixed(2)}
        </Text>
      </View>

      {/* EXPENSE LIST */}
      <FlatList
        data={expenses}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ExpenseItemCard item={item} />
        )}
        contentContainerStyle={tailwind`pb-20`}
        ListEmptyComponent={<EmptyList />}
      />

    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
