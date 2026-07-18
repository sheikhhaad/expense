import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

const BackHeader = ({
  title = "Title",
  showBack = false,
  onBackPress,
}) => {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="dark" backgroundColor="transparent" />

      <View style={styles.headerContainer}>
        {showBack && (
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={onBackPress}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#000"
            />
          </TouchableOpacity>
        )}

        <Text style={styles.title}>{title}</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#ffffffff",
    borderBottomWidth:1,
    borderBottomColor:"#d1d1d1ff",
    paddingBottom:10,
  },

  headerContainer: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  backButton: {
    position: "absolute",
    left: 15,
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },
});

export default BackHeader;