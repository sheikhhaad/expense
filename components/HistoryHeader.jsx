import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

const HistoryHeader = () => {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="dark" backgroundColor="white" />

      <View style={styles.headerContainer}>

        <Text style={styles.title}>
          History
        </Text>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  safeArea: {
    backgroundColor: "white",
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
    color: "#000",
  },

});


export default HistoryHeader;