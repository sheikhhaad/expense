import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

const ProfileHeader = () => {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="dark" backgroundColor="#d8d1d1ff" />

      <View style={styles.headerContainer}>

        <Text style={styles.title}>
          Profile & Settings
        </Text>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  safeArea: {
    backgroundColor: "#d8d1d1ff",
  },

  headerContainer: {
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000000ff",
  },

});


export default ProfileHeader;