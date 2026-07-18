import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";

const TransactionHeader = () => {
  const router = useRouter();

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="dark" backgroundColor="white" />

      <View style={styles.headerContainer}>
        {/* Back */}
        <TouchableOpacity
          style={styles.leftButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>New Transaction</Text>

        {/* Add */}
        <TouchableOpacity onPress={() => router.push("/addCustomcateogory")} style={styles.rightButton}>
          <Text style={styles.cancelText}>Add</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TransactionHeader;

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },

  headerContainer: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
  },

  leftButton: {
    width: 60,
  },

  rightButton: {
    width: 60,
    alignItems: "flex-end",
  },

  cancelText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2196F3",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },
});