import React, { useEffect, useRef } from "react";
import { View, StyleSheet, ActivityIndicator, Animated } from "react-native";

const Loading = ({ message = "Loading..." }) => {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <ActivityIndicator size="large" color="#4F46E5" style={styles.spinner} />
        <Animated.Text style={[styles.text, { opacity: pulseAnim }]}>
          {message}
        </Animated.Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F7FB", // sleeker light mode backdrop
  },
  card: {
    padding: 25,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  spinner: {
    transform: [{ scale: 1.2 }],
  },
  text: {
    marginTop: 18,
    fontSize: 16,
    fontWeight: "600",
    color: "#1A297D",
    letterSpacing: 0.5,
    textAlign: "center",
  },
});

export default Loading;
