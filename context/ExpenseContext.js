import React, { createContext, useContext, useEffect, useState,} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { getDate, getId } from "../helper";
import { useAuth } from "./AuthContext";

export const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const { currentUser } = useAuth();

  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load user expenses
  useEffect(() => {
    const loadExpenses = async () => {
      try {
        if (!currentUser) {
          setExpenses([]);
          setIsLoading(false);
          return;
        }

        const storedExpenses =
          await AsyncStorage.getItem(
            `ExpenseList_${currentUser.id}`
          );

        if (storedExpenses) {
          setExpenses(JSON.parse(storedExpenses));
        } else {
          setExpenses([]);
        }
      } catch (error) {
        console.log(
          "Load Expense Error:",
          error
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadExpenses();
  }, [currentUser]);


  useEffect(() => {
    const saveExpenses = async () => {
      try {
        if (!currentUser || isLoading) return;

        await AsyncStorage.setItem(
          `ExpenseList_${currentUser.id}`,
          JSON.stringify(expenses)
        );
      } catch (error) {
        console.log(
          "Save Expense Error:",
          error
        );
      }
    };

    saveExpenses();
  }, [expenses, currentUser, isLoading]);

  // Add Expense
  const addExpense = (expense) => {
    if (!expense.category) return;

    const newExpense = {
      id: getId(),
      title: expense.title,
      amount: Number(expense.amount),
      category: expense.category.name,
      color: expense.category.color,
      icon: expense.category.icon,
      date: getDate(),
      userId: currentUser?.id,
    };

    setExpenses((prev) => [
      newExpense,
      ...prev,
    ]);
  };

  // Delete Expense
  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter(
        (item) =>
          String(item.id) !== String(id)
      )
    );
  };

  // Clear All Expenses
  const clearExpenses = async () => {
    try {
      if (!currentUser) return;

      await AsyncStorage.removeItem(
        `ExpenseList_${currentUser.id}`
      );

      setExpenses([]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        clearExpenses,
        isLoading,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpenses = () =>
  useContext(ExpenseContext);