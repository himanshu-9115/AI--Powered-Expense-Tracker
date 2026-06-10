import React, { useState } from "react";
import { View, Text, ScrollView,  Pressable, ActivityIndicator,} from "react-native";

import tailwind from "twrnc";
import { useExpenses } from "../../context/ExpenseContext";
import { getAIAdvice } from "../screens/AiService";

const Ai = () => {
  const { expenses } = useExpenses();

  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (expenses.length === 0) {
      setReport("❌ No expenses found. Please add some expenses first.");
      return;
    }

    setLoading(true);

    try {
      const totalSpent = expenses.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      const categoryTotals = {};

      expenses.forEach((item) => {
        categoryTotals[item.category] =
          (categoryTotals[item.category] || 0) +
          Number(item.amount);
      });

      const summary = `
Expense Summary

Total Transactions: ${expenses.length}

Total Spending: ₹${totalSpent}

Category Breakdown:
${Object.entries(categoryTotals)
  .map(([category, amount]) => `${category}: ₹${amount}`)
  .join("\n")}

Recent Expenses:
${expenses
  .slice(-10)
  .map(
    (item) =>
      `${item.title} - ₹${item.amount} (${item.category})`
  )
  .join("\n")}
`;

      const result = await getAIAdvice(summary);

      setReport(result);
    } catch (error) {
      console.log(error);
      setReport("❌ Failed to generate AI report.");
    }

    setLoading(false);
  };

  return (
    <ScrollView style={tailwind`flex-1 bg-white p-5`}>
      <Text style={tailwind`text-4xl font-bold mb-2`}>
        🤖 AI Expense Tracker & Advisor
      </Text>

      <Text style={tailwind`text-gray-500 mb-5 font-bold`}>
        Analyze spending habits and maximize savings
      </Text>

      <View style={tailwind`bg-gray-100 p-5 rounded-2xl mb-5`}>
        <Text style={tailwind`text-xl font-bold`}>
          Total Transactions
        </Text>

        <Text style={tailwind`text-3xl font-bold mt-2`}>
          {expenses.length}
        </Text>
      </View>

      <Pressable
        onPress={handleAnalyze}
        style={tailwind`bg-black p-5 rounded-xl`}
      >
        <Text style={tailwind`text-white text-center text-lg font-bold`}>
          Generate AI Report
        </Text>
      </Pressable>

      {loading && (
        <ActivityIndicator
          size="large"
          style={tailwind`mt-10`}
        />
      )}

      {report ? (
        <View
          style={tailwind`bg-gray-100 rounded-xl p-5 mt-5`}
        >
          <Text style={tailwind`text-base leading-7`}>
            {report}
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
};

export default Ai;