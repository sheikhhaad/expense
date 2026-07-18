import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/context/AuthContext";

const DashboardHeader = () => {
   let {user} = useAuth();
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="light" backgroundColor="#4FACFE" />

      <LinearGradient
        colors={["#4FACFE", "white"]}
        start={{ x: 0, y: 2 }}
        end={{ x: 1, y: 5 }}
        style={styles.headerContainer}
      >
        {/* Left Section */}
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.fullName.slice(0,1).toUpperCase()}</Text>
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.name}>{user?.fullName}</Text>
            <Text style={styles.welcomeText}>Welcome back</Text>
          </View>
        </View>

        {/* Right Section */}
        <View style={styles.iconsContainer}>
          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/622/622669.png",
              }}
              style={styles.icon}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3239/3239952.png",
              }}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
 safeArea: {
  backgroundColor:  "#4FACFE",
},

headerContainer: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 20,
  paddingVertical: 20,
},

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  avatarText: {
    color: "#2196F3",
    fontSize: 18,
    fontWeight: "bold",
  },

  textContainer: {
    justifyContent: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },

  welcomeText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginTop: 2,
  },

  iconsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },

  icon: {
    width: 22,
    height: 22,
    tintColor: "#2196F3",
  },
});

export default DashboardHeader;