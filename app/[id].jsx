import { router, useLocalSearchParams } from "expo-router";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 🔑 Logged-in user (TEMP)
const currentUserId = "user_101";

export default function AnnouncementDetail() {
  const { title, summary, createdBy, id } = useLocalSearchParams();

  // 👑 Check if current user is creator (admin for this announcement)
  const isCreator = createdBy === currentUserId;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <View style={styles.headerIconBox}>
            <Image
              source={require("../assets/images/people.png")}
              style={styles.headerIcon}
            />
          </View>
          <Text style={styles.headerTitle}>
            {title || "Announcement"}
          </Text>
        </View>
      </View>

      {/* Announcement Text */}
      <View style={styles.body}>
        <Text style={styles.bodyText}>
          {summary ||
            "This is a brief announcement message. Important information will be shown here."}
        </Text>
      </View>

      {/* Message Input Bar */}
      <View style={styles.inputBar}>
        {/* Pin */}
        <TouchableOpacity style={styles.iconBtn}>
          <Image
            source={require("../assets/images/pin.png")}
            style={styles.iconpin}
          />
        </TouchableOpacity>

        {/* Camera */}
        <TouchableOpacity style={styles.iconBtn}>
          <Image
            source={require("../assets/images/cam.png")}
            style={styles.icon}
          />
        </TouchableOpacity>

        {/* Input */}
        <TextInput
          placeholder={
            isCreator
              ? "Reply to users..."
              : "Message admin..."
          }
          placeholderTextColor="#999"
          style={styles.input}
        />

        {/* Send / Open Chat */}
        <TouchableOpacity
          style={styles.sendBtn}
          onPress={() => {
            if (isCreator) {
              // 👑 Creator (admin) → chat list
              router.push({
                pathname: "/chatList",
                params: { announcementId: id },
              });
            } else {
              // 👤 User → chat with creator
              router.push({
                pathname: "/chatScreen",
                params: {
                  user: "Announcement Admin",
                  announcementId: id,
                },
              });
            }
          }}
        >
          <Image
            source={require("../assets/images/nex1.png")}
            style={styles.sendIcon}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#6fa6c2",
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  backArrow: {
    fontSize: 28,
    marginRight: 10,
  },

  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#4b6f88",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  headerIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#ffffff",
  },

  /* Body */
  body: {
    flex: 1,
    padding: 20,
  },

  bodyText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },

  /* Input Bar */
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    backgroundColor: "#f8f8f8",
  },

  iconBtn: {
    padding: 7,
  },

  iconpin: {
    height: 35,
    width: 35,
    backgroundColor: "#ffffff",
    borderRadius: 30,
  },

  icon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
  },

  input: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginHorizontal: 10,
    fontSize: 15,
  },

  sendBtn: {
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  sendIcon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
    borderRadius: 20,
  },
});
