import React, { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform,} from "react-native";
import tailwind from "twrnc";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused] = useState("");

  const handleRegister = async () => {
    const result = await register(name, email, password);

    if (!result.success) {
      alert(result.message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={tailwind`flex-1 justify-center bg-gray-100 px-6`}
    >
      <View style={tailwind`bg-white p-6 rounded-2xl shadow-lg`}>
        
        <Text style={tailwind`text-4xl font-bold mb-8 text-center`}>
          REGISTER
        </Text>

        {/* Name */}
        <TextInput
          placeholder="NAME"
          value={name}
          onChangeText={setName}
          onFocus={() => setFocused("name")}
          onBlur={() => setFocused("")}
          style={[
            tailwind`border p-4 rounded-xl mb-4 font-bold`,
            {
              borderColor: focused === "name" ? "black" : "#ccc",
            },
          ]}
        />

        {/* Email */}
        <TextInput
          placeholder="EMAIL"
          value={email}
          onChangeText={setEmail}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused("")}
          style={[
            tailwind`border p-4 rounded-xl mb-4 font-bold`,
            {
              borderColor: focused === "email" ? "black" : "#ccc",
            },
          ]}
        />

        {/* Password */}
        <TextInput
          placeholder="PASSWORD"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          onFocus={() => setFocused("password")}
          onBlur={() => setFocused("")}
          style={[
            tailwind`border p-4 rounded-xl mb-6 font-bold`,
            {
              borderColor: focused === "password" ? "black" : "#ccc",
            },
          ]}
        />

        {/* Button */}
        <Pressable
          onPress={handleRegister}
          style={({ pressed }) => [
            tailwind`p-4 rounded-xl items-center`,
            {
              backgroundColor: pressed ? "#333" : "#000",
              transform: [{ scale: pressed ? 0.97 : 1 }],
            },
          ]}
        >
          <Text style={tailwind`text-white font-bold text-lg`}>
            REGISTER
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}