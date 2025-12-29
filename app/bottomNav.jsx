import { View, TouchableOpacity, Image, StyleSheet } from "react-native";
import { router, usePathname } from "expo-router";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <View style={styles.nav}>
      <TouchableOpacity onPress={() => router.replace("/communityScreen")}>
        <Image
          source={require("../assets/images/people.png")}
          style={[
            styles.icon,
            pathname === "/communityScreen" ? styles.active : styles.inactive,
          ]}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/chatScreen")}>
        <Image
          source={require("../assets/images/nex1.png")}
          style={[
            styles.icon,
            pathname === "/chatScreen" ? styles.active : styles.inactive,
          ]}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    position: "absolute",
    bottom: 10,
    left: 15,
    right: 15,
    height: 70,
    backgroundColor: "#bacdf4ff",
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    elevation: 10,
  },

  icon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
    borderRadius:20,
    
  },

  active: {
    opacity: 1,
  },

  inactive: {
    opacity: 1,
  },
});
