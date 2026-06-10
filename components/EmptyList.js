import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import tailwind from 'twrnc'

const EmptyList = ({

    title = "No Expense Yet",
  message = "Add a new expense to see it in your List.."
}) => {

  return (
    <View style={tailwind `flex-1 justify-center items-center p-8 mt-10`}>
      <Text style={tailwind `text-3xl font-bold `}>✏️</Text>
      <Text style={tailwind `text-2xl font-bold mb-2 text-gray-800`}>{title}</Text>
       <Text style={tailwind `text-base text-gray-500 text-center text-2xl`}>{message}</Text>
    </View>
  )
}

export default EmptyList

const styles = StyleSheet.create({})