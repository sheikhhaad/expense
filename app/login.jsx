import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Animated,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import api from "../utils/serverApi";
import { useAuth } from "../context/AuthContext";

const LoginScreen = () => {
  const [pin, setPin] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { getUser } = useAuth();
  const inputRef = useRef(null);

  // Animation for shake effect
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Filter only digits
  const handlePinChange = (text) => {
    const digits = text.replace(/[^0-9]/g, "");
    setPin(digits);
    setErrorMessage("");
  };

  // Shake animation using translateX
  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleLogin = async () => {
    if (pin.length !== 4) {
      setErrorMessage("PIN must be 4 digits");
      shake();
      return;
    }

    const userId = await AsyncStorage.getItem("userId");

    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await api.post("/login", { pin, userId });

      if (res.data.token) {
        await AsyncStorage.setItem("token", res.data.token);
      }

      await getUser();
      router.replace("/(tabs)");
    } catch (error) {
      console.log("Login error:", error);
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Login Failed. Please try again.";
      setErrorMessage(msg);
      shake();
    } finally {
      setIsLoading(false);
    }
  };

  const renderPinDots = () => (
    <View style={styles.pinDotsContainer}>
      {[0, 1, 2, 3].map((index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.pinDot,
            pin.length > index && styles.pinDotFilled,
            errorMessage && styles.pinDotError,
          ]}
          activeOpacity={0.7}
          onPress={() => inputRef.current?.focus()}
        >
          {pin.length > index && <View style={styles.pinDotInner} />}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

      {/* Decorative background */}
      <View style={styles.backgroundGradient}>
        <View style={styles.circle1} />
        <View style={styles.circle2} />
        <View style={styles.circle3} />
      </View>

      <View style={styles.innerContainer}>
        <View style={styles.logoWrapper}>
          <Ionicons name="shield-checkmark" size={50} color="#4F46E5" />
        </View>

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>
          Enter your 4-digit PIN to access your account
        </Text>

        <View style={styles.pinContainer}>
          <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
            {renderPinDots()}
          </Animated.View>

          <TextInput
            ref={inputRef}
            style={styles.pinHiddenInput}
            keyboardType="number-pad"
            maxLength={4}
            secureTextEntry={!showPin}
            value={pin}
            onChangeText={handlePinChange}
            autoFocus
            caretHidden
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />
        </View>

        {errorMessage ? (
          <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={20} color="#EF4444" />
              <Text style={styles.error}>{errorMessage}</Text>
            </View>
          </Animated.View>
        ) : null}

        <TouchableOpacity
          style={styles.showPinToggle}
          onPress={() => setShowPin(!showPin)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={showPin ? "eye-off-outline" : "eye-outline"}
            size={20}
            color="#6B7280"
          />
          <Text style={styles.showPinText}>
            {showPin ? "Hide" : "Show"} PIN
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.loginBtn,
            pin.length === 4 && styles.loginBtnActive,
            (isLoading || pin.length !== 4) && styles.loginBtnDisabled,
          ]}
          onPress={handleLogin}
          disabled={isLoading || pin.length !== 4}
          activeOpacity={0.7}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFF" size="small" />
          ) : (
            <>
              <Text style={styles.loginText}>Sign In</Text>
              <Ionicons name="arrow-forward" size={22} color="#FFF" />
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/forgot-pin")}
          style={styles.forgotContainer}
          activeOpacity={0.7}
        >
          <Text style={styles.forgot}>Forgot PIN?</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Don't have an account? </Text>
          <TouchableOpacity
            onPress={() => router.push("/register")}
            activeOpacity={0.7}
          >
            <Text style={styles.registerTextBold}>Register</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLine} />
          <Text style={styles.footerText}>Secure Banking App</Text>
          <View style={styles.footerLine} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  backgroundGradient: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  circle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(79, 70, 229, 0.05)",
    top: -100,
    right: -100,
  },
  circle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(79, 70, 229, 0.08)",
    bottom: 50,
    left: -50,
  },
  circle3: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(79, 70, 229, 0.06)",
    top: "40%",
    right: -50,
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 30,
    justifyContent: "center",
  },
  logoWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 30,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1F2937",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    color: "#6B7280",
    marginBottom: 40,
    fontSize: 15,
    lineHeight: 22,
  },
  pinContainer: {
    alignItems: "center",
    marginBottom: 10,
    position: "relative",
  },
  pinHiddenInput: {
    position: "absolute",
    width: "100%",
    height: "100%",
    opacity: 0,
  },
  pinDotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  pinDot: {
    width: 60,
    height: 70,
    backgroundColor: "#FFF",
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  pinDotFilled: {
    borderColor: "#4F46E5",
    backgroundColor: "#EEF2FF",
  },
  pinDotError: {
    borderColor: "#EF4444",
    backgroundColor: "#FEE2E2",
  },
  pinDotInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#4F46E5",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEE2E2",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 16,
    marginHorizontal: 10,
  },
  error: {
    color: "#DC2626",
    fontSize: 14,
    marginLeft: 8,
    fontWeight: "500",
  },
  showPinToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
    paddingVertical: 8,
  },
  showPinText: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 8,
    fontWeight: "500",
  },
  loginBtn: {
    backgroundColor: "#9CA3AF",
    height: 55,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  loginBtnActive: {
    backgroundColor: "#4F46E5",
  },
  loginBtnDisabled: {
    opacity: 0.6,
  },
  loginText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
  forgotContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  forgot: {
    color: "#4F46E5",
    fontWeight: "600",
    fontSize: 15,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
    paddingVertical: 10,
  },
  registerText: {
    color: "#6B7280",
    fontSize: 15,
  },
  registerTextBold: {
    color: "#4F46E5",
    fontWeight: "bold",
    fontSize: 15,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    gap: 12,
  },
  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
    maxWidth: 80,
  },
  footerText: {
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "500",
    letterSpacing: 0.5,
  },
});

export default LoginScreen;
