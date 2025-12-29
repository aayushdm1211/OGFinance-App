import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function UserDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>User Dashboard</Text>

      {/* Message Admin */}
      <TouchableOpacity
        style={styles.msgBtn}
        onPress={() =>
          router.push({
            pathname: "/chatScreen",
            params: { user: "Admin" },
          })
        }
      >
        <Text style={styles.btnText}>Message Admin</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { fontSize: 26, marginBottom: 30 },
  msgBtn: {
    backgroundColor: "#4da3ff",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  btnText: { color: "#fff", fontSize: 16 },
});
