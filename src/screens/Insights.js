import React, { useMemo, useState } from "react";
import { StyleSheet,  Text,  View,  ScrollView,  Pressable,} from "react-native";
import { PieChart } from "react-native-gifted-charts";
import tailwind from "twrnc";
import { useExpenses } from "../../context/ExpenseContext";
import { useNavigation } from "@react-navigation/native";

const Insights = () => {
  const { expenses } = useExpenses();
  const navigation = useNavigation();

  const [selectedCategory, setSelectedCategory] =
    useState(null);

  const grandTotal = useMemo(() => {
    return expenses.reduce(
      (sum, item) =>
        sum + parseFloat(item.amount || 0),
      0
    );
  }, [expenses]);

  const pieChartData = useMemo(() => {
    if (!expenses.length) {
      return [
        {
          value: 1,
          text: "No Data",
          color: "#E5E7EB",
        },
      ];
    }

    const grouped = expenses.reduce(
      (acc, current) => {
        const category =
          current.category || "Other";

        if (!acc[category]) {
          acc[category] = {
            value: 0,
            color:
              current.color || "#3B82F6",
            label: category,
          };
        }

        acc[category].value += parseFloat(
          current.amount || 0
        );

        return acc;
      },
      {}
    );

    return Object.values(grouped).map(
      (item) => ({
        value: item.value,
        color: item.color,
        text: item.label,
      })
    );
  }, [expenses]);

  const highestCategory = useMemo(() => {
    if (!pieChartData.length) return null;

    return pieChartData.reduce((a, b) =>
      a.value > b.value ? a : b
    );
  }, [pieChartData]);

  const monthlyGoal = 50000;

  const progress =
    grandTotal > 0
      ? (grandTotal / monthlyGoal) * 100
      : 0;

  return (
    <ScrollView style={tailwind`flex-1 bg-gray-50`}>

      {/* HEADER */}
      <View style={tailwind`px-5 mt-8`}>
        <Text
          style={tailwind`text-4xl font-bold text-black`}
        >
          Spending Summary
        </Text>

        <Text
          style={tailwind`text-gray-500 mt-1`}
        >
          Track and analyze your expenses
        </Text>
      </View>

      {/* AI CARD */}
      <View
        style={[
          tailwind`mx-5 mt-5 p-5 rounded-3xl`,
          {
            backgroundColor: "#111827",
          },
        ]}
      >
        <Text
          style={tailwind`text-yellow-400 font-bold`}
        >
          AI Powered
        </Text>

        <Text
          style={tailwind`text-white text-2xl font-bold mt-2`}
        >
          🤖 Analyze Your Expenses
        </Text>

        <Text
          style={tailwind`text-gray-300 mt-2`}
        >
          Find unnecessary expenses, savings
          opportunities and get personalized
          budget recommendations.
        </Text>

        <Pressable
          onPress={() =>
            navigation.navigate("Ai")
          }
          style={tailwind`bg-yellow-400 mt-4 py-3 rounded-2xl`}
        >
          <Text
            style={tailwind`text-center font-bold`}
          >
            Analyze with AI →
          </Text>
        </Pressable>
      </View>

      {/* STATS */}
      <View
        style={tailwind`flex-row px-5 mt-5`}
      >
        <View
          style={tailwind`bg-green-100 flex-1 mr-2 p-4 rounded-3xl`}
        >
          <Text
            style={tailwind`text-green-700 font-bold`}
          >
            Total Expenses
          </Text>

          <Text
            style={tailwind`text-2xl font-black mt-2`}
          >
            ₹ {grandTotal.toFixed(0)}
          </Text>
        </View>

        <View
          style={tailwind`bg-blue-100 flex-1 ml-2 p-4 rounded-3xl`}
        >
          <Text
            style={tailwind`text-blue-700 font-bold`}
          >
            Transactions
          </Text>

          <Text
            style={tailwind`text-2xl font-black mt-2`}
          >
            {expenses.length}
          </Text>
        </View>
      </View>

      {/* HEALTH SCORE */}
      <View
        style={tailwind`mx-5 mt-5 bg-white p-5 rounded-3xl`}
      >
        <Text
          style={tailwind`font-bold text-lg`}
        >
          Financial Health
        </Text>

        <Text
          style={tailwind`text-5xl font-black text-green-600 mt-2`}
        >
          8.5/10
        </Text>

        <Text
          style={tailwind`text-gray-500 mt-2`}
        >
          Excellent spending habits.
        </Text>
      </View>

      {/* MONTHLY GOAL */}
      <View
        style={tailwind`mx-5 mt-5 bg-white p-5 rounded-3xl`}
      >
        <Text style={tailwind`font-bold`}>
          Monthly Budget Goal
        </Text>

        <View
          style={tailwind`bg-gray-200 h-4 rounded-full mt-4`}
        >
          <View
            style={{
              width: `${Math.min(
                progress,
                100
              )}%`,
              height: 16,
              backgroundColor: "#10B981",
              borderRadius: 20,
            }}
          />
        </View>

        <Text
          style={tailwind`mt-3 text-gray-500`}
        >
          ₹ {grandTotal.toFixed(0)} / ₹{" "}
          {monthlyGoal}
        </Text>
      </View>

      {/* HIGHEST CATEGORY */}
      {highestCategory && (
        <View
          style={tailwind`mx-5 mt-5 bg-red-50 p-5 rounded-3xl`}
        >
          <Text
            style={tailwind`text-red-700 font-bold`}
          >
            Highest Spending Category
          </Text>

          <Text
            style={tailwind`text-2xl font-black mt-2`}
          >
            {highestCategory.text}
          </Text>

          <Text
            style={tailwind`text-lg`}
          >
            ₹{" "}
            {highestCategory.value.toFixed(
              2
            )}
          </Text>
        </View>
      )}

      {/* SAVING TIP */}
      <View
        style={tailwind`mx-5 mt-5 bg-green-50 p-5 rounded-3xl`}
      >
        <Text
          style={tailwind`text-green-700 font-bold`}
        >
          💡 Smart Savings Tip
        </Text>

        <Text
          style={tailwind`mt-2 text-gray-700`}
        >
          Reduce your highest expense
          category by 10% and increase your
          monthly savings significantly.
        </Text>
      </View>

      {/* PIE CHART */}
      <View
        style={tailwind`items-center bg-white mx-4 mt-5 rounded-3xl py-5`}
      >
        <PieChart
          donut
          data={pieChartData}
          radius={170}
          innerRadius={80}
          focusOnPress
          extraRadiusForFocused={15}
          showText
          labelsPosition="outside"
          onPress={(item) =>
            setSelectedCategory(item)
          }
          centerLabelComponent={() => (
            <View
              style={tailwind`items-center`}
            >
              <Text
                style={tailwind`text-xs text-gray-500`}
              >
                Total
              </Text>

              <Text
                style={tailwind`text-2xl font-black`}
              >
                ₹ {grandTotal.toFixed(0)}
              </Text>
            </View>
          )}
        />
      </View>

      {/* CATEGORY LIST */}
      <View
        style={tailwind`px-5 mt-5 mb-10`}
      >
        <Text
          style={tailwind`text-2xl font-bold mb-4`}
        >
          Categories Breakdown
        </Text>

        {pieChartData.map(
          (item, index) => (
            <View
              key={index}
              style={tailwind`bg-white p-4 rounded-2xl mb-3 flex-row justify-between`}
            >
              <View
                style={tailwind`flex-row items-center`}
              >
                <View
                  style={{
                    width: 15,
                    height: 15,
                    borderRadius: 10,
                    backgroundColor:
                      item.color,
                    marginRight: 10,
                  }}
                />

                <Text
                  style={tailwind`font-bold`}
                >
                  {item.text}
                </Text>
              </View>

              <Text
                style={tailwind`font-black`}
              >
                ₹{" "}
                {item.value.toFixed(2)}
              </Text>
            </View>
          )
        )}
      </View>

    </ScrollView>
  );
};

export default Insights;

const styles = StyleSheet.create({});