import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

const USERS = [
  { id: "1", name: "Manish" },
  { id: "2", name: "Vinayak" },
  { id: "3", name: "Aayush" },
  { id: "4", name: "Tejas" },
];

export default function ChatList() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chats</Text>

      <FlatList
        data={USERS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/chatScreen",
                params: { user: item.name },
              })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.msg}>Hello, Good morning</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  header: { fontSize: 26, marginBottom: 15 },
  card: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  name: { fontSize: 18, fontWeight: "600" },
  msg: { color: "#555" },
});
