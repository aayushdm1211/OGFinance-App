import { router } from "expo-router";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomNav from "./bottomNav";
import { SAMPLE_ANNOUNCEMENTS } from "./models/announcement";

// 🔑 Logged-in user (TEMP)
const currentUserId = "user_101";

export default function CommunityScreen() {
  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Communities</Text>

        {/* Create Announcement */}
        <TouchableOpacity
          style={styles.createCard}
          onPress={() => router.push("/announcement")}
        >
          <Image
            source={require("../assets/images/people.png")}
            style={styles.createIcon}
          />
          <Text style={styles.createText}>Make Announcement</Text>
        </TouchableOpacity>

        {/* Announcement List */}
        <FlatList
          data={SAMPLE_ANNOUNCEMENTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.announcementCard}
              onPress={() =>
                router.push({
                  pathname: "/[id]",
                  params: {
                    id: item.id,
                    title: item.title,
                    summary: item.summary,
                    createdBy: item.createdBy,
                  },
                })
              }
            >
              <Image
                source={require("../assets/images/people.png")}
                style={styles.leftIcon}
              />
              <Text style={styles.announcementText}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },

  header: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 15,
  },

  createCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#03396c",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },

  createIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },

  createText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },

  announcementCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },

  leftIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
    borderRadius: 20,
  },

  announcementText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
