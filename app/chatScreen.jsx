import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function ChatScreen() {
  const { user } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{user || "Admin"}</Text>
      </View>

      {/* Messages */}
      <View style={styles.messages} />

      {/* Input */}
      <View style={styles.inputBar}>
        <TextInput placeholder="message..." style={styles.input} />
        <TouchableOpacity style={styles.sendBtn}>
          <Text style={{ color: "#fff" }}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#6fa6c2",
    padding: 15,
  },
  back: { fontSize: 26, marginRight: 10 },
  title: { fontSize: 18, fontWeight: "600" },
  messages: { flex: 1 },
  inputBar: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  input: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: "#4da3ff",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
});
