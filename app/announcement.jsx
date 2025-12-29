import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

// 🔑 Logged-in user (TEMP)
const currentUserId = "user_101";

export default function CreateAnnouncement() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Create Announcement</Text>

      <TextInput
        placeholder="Title"
        style={styles.input}
      />

      <TextInput
        placeholder="Summary"
        style={[styles.input, { height: 120 }]}
        multiline
      />

      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          // Later: save announcement with createdBy = currentUserId
          router.back();
        }}
      >
        <Text style={styles.btnText}>Post</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  btn: {
    backgroundColor: "#03396c",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
