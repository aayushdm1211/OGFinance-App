import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { login } from "./controllers/authController";
export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // 🔹 UI MODE (user / admin)
  const [loginMode, setLoginMode] = useState("user"); // "user" | "admin"

  const handleLogin = async () => {
    try {
      const data = await login(username, password);

      // ✅ Save userId
      await AsyncStorage.setItem("userId", data.userId);

      // 🔄 Navigate to community
      router.replace("/communityScreen");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Hike</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Finance Community</Text>

        {/* 🔹 USER / ADMIN TOGGLE */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleBtn,
              loginMode === "user" && styles.activeToggle,
            ]}
            onPress={() => setLoginMode("user")}
          >
            <Text
              style={[
                styles.toggleText,
                loginMode === "user" && styles.activeToggleText,
              ]}
            >
              User
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleBtn,
              loginMode === "admin" && styles.activeToggle,
            ]}
            onPress={() => setLoginMode("admin")}
          >
            <Text
              style={[
                styles.toggleText,
                loginMode === "admin" && styles.activeToggleText,
              ]}
            >
              Admin
            </Text>
          </TouchableOpacity>
        </View>

        {/* Inputs */}
        <TextInput
          placeholder="Username"
          style={styles.input}
          value={username}
          onChangeText={(text) =>
            setUsername(text.replace(/[^A-Za-z0-9._@]/g, ""))
          }
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        {/* Login */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>
            Login as {loginMode === "admin" ? "Admin" : "User"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signUpScreen")}>
          <Text style={styles.link}>New user? Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    alignItems: "center",
  },

  header: {
    backgroundColor: "#011f4b",
    height: 120,
    paddingHorizontal: 20,
    borderRadius: 20,
    justifyContent: "center",
    marginTop: -20,
    width: 380,
  },

  headerText: {
    color: "#ffffff",
    fontSize: 36,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    marginTop: -20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0A1F44",
    marginBottom: 20,
  },

  /* 🔹 Toggle */
  toggleContainer: {
    flexDirection: "row",
    backgroundColor: "#E5EAF0",
    borderRadius: 10,
    marginBottom: 20,
    overflow: "hidden",
  },

  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },

  activeToggle: {
    backgroundColor: "#ffffff",
  },

  toggleText: {
    fontSize: 16,
    color: "#555",
    fontWeight: "600",
  },

  activeToggleText: {
    color: "#005b96",
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    height: 50,
    width: 350,
  },

  button: {
    backgroundColor: "#005b96",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  link: {
    marginTop: 20,
    textAlign: "center",
    color: "#0A1F44",
  },
});
