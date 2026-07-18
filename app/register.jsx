import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  StatusBar,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import api from "../utils/serverApi";

const Register = () => {
  const [step, setStep] = useState(1);

  // Individual toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPin, setShowPin] = useState(false);

  // Form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cnic, setCnic] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pin, setPin] = useState("");

  // Animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Ref for PIN input
  const pinInputRef = useRef(null);

  // Auto-focus PIN input when step 2 appears
  useEffect(() => {
    if (step === 2) {
      setTimeout(() => pinInputRef.current?.focus(), 300);
    }
  }, [step]);

  // Animation on step change
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [step]);

  // Handlers for digits-only fields
  const handlePhoneChange = (text) => {
    setPhoneNumber(text.replace(/[^0-9]/g, ""));
  };
  const handleCnicChange = (text) => {
    setCnic(text.replace(/[^0-9]/g, ""));
  };
  const handlePinChange = (text) => {
    setPin(text.replace(/[^0-9]/g, ""));
  };

  const handleSubmit = async () => {
    if (step === 1) {
      if (!fullName || !email || !phoneNumber || !cnic || !password) {
        Alert.alert("Error", "Please fill all fields");
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert("Error", "Password does not match");
        return;
      }
      if (password.length < 6) {
        Alert.alert("Error", "Password must be at least 6 characters");
        return;
      }
      setStep(2);
      return;
    }

    if (!pin || pin.length !== 4) {
      Alert.alert("Error", "Please set a 4-digit PIN");
      return;
    }

    try {
      const res = await api.post("/register", {
        fullName,
        email,
        phoneNumber,
        cnic,
        password,
        pin,
      });

      if (res.data.token && res.data.userId) {
        await AsyncStorage.setItem("token", res.data.token);
        await AsyncStorage.setItem("userId", res.data.userId);
      }

      Alert.alert("Success", "Account created successfully!");
      router.replace("/login");
    } catch (error) {
      console.log("Registration error:", error);
      Alert.alert(
        "Error",
        error?.response?.data?.message || error?.message || "Something went wrong"
      );
    }
  };

  // Render input with individual toggle logic
  const renderInput = (
    label,
    value,
    setValue,
    placeholder,
    icon,
    secure = false,
    toggleSecure = null,
    options = {}
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Ionicons name={icon} size={20} color="#6B7280" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={setValue}
          secureTextEntry={secure}
          {...options}
        />
        {toggleSecure && (
          <TouchableOpacity onPress={toggleSecure} style={styles.eyeIcon}>
            <Ionicons
              name={secure ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#6B7280"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Step Indicator */}
        <View style={styles.header}>
          <View style={styles.stepIndicator}>
            <View style={[styles.stepDot, step === 1 && styles.stepDotActive]} />
            <View style={[styles.stepLine, step === 2 && styles.stepLineActive]} />
            <View style={[styles.stepDot, step === 2 && styles.stepDotActive]} />
          </View>
          <Text style={styles.stepText}>Step {step} of 2</Text>
        </View>

        <Animated.View
          style={[
            styles.formContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.welcomeContainer}>
            <Text style={styles.title}>
              {step === 1 ? "Create Account" : "Secure Your Account"}
            </Text>
            <Text style={styles.subtitle}>
              {step === 1
                ? "Join us and start your journey"
                : "Set a 4-digit PIN for extra security"}
            </Text>
          </View>

          {step === 1 ? (
            <>
              {renderInput(
                "Full Name",
                fullName,
                setFullName,
                "Enter your full name",
                "person-outline"
              )}
              {renderInput(
                "Email Address",
                email,
                setEmail,
                "Enter your email",
                "mail-outline",
                false,
                null,
                { keyboardType: "email-address", autoCapitalize: "none" }
              )}
              {renderInput(
                "Phone Number",
                phoneNumber,
                handlePhoneChange,
                "Enter your phone number",
                "call-outline",
                false,
                null,
                { keyboardType: "phone-pad" }
              )}
              {renderInput(
                "CNIC Number",
                cnic,
                handleCnicChange,
                "Enter your CNIC",
                "card-outline",
                false,
                null,
                { keyboardType: "number-pad" }
              )}
              {renderInput(
                "Password",
                password,
                setPassword,
                "Create a password",
                "lock-closed-outline",
                !showPassword,
                () => setShowPassword(!showPassword)
              )}
              {renderInput(
                "Confirm Password",
                confirmPassword,
                setConfirmPassword,
                "Confirm your password",
                "lock-closed-outline",
                !showConfirmPassword,
                () => setShowConfirmPassword(!showConfirmPassword)
              )}
            </>
          ) : (
            <View style={styles.pinContainer}>
              <View style={styles.pinIconContainer}>
                <Ionicons name="shield-checkmark-outline" size={60} color="#4F46E5" />
              </View>
              <Text style={styles.pinSubtitle}>
                Create a 4-digit PIN to secure your account
              </Text>

              <View style={styles.pinInputContainer}>
                {[0, 1, 2, 3].map((index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.pinBox,
                      pin.length > index && styles.pinBoxFilled,
                    ]}
                    activeOpacity={0.7}
                    onPress={() => pinInputRef.current?.focus()}
                  >
                    <Text style={styles.pinDigit}>
                      {pin.length > index ? "●" : ""}
                    </Text>
                  </TouchableOpacity>
                ))}
                <TextInput
                  ref={pinInputRef}
                  style={styles.pinHiddenInput}
                  keyboardType="number-pad"
                  maxLength={4}
                  value={pin}
                  onChangeText={handlePinChange}
                  secureTextEntry={!showPin}
                  caretHidden
                  autoFocus={step === 2}
                  textContentType="oneTimeCode"
                  autoComplete="one-time-code"
                />
              </View>

              <TouchableOpacity
                style={styles.pinToggle}
                onPress={() => setShowPin(!showPin)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={showPin ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#6B7280"
                />
                <Text style={styles.pinToggleText}>
                  {showPin ? "Hide" : "Show"} PIN
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.button,
              (step === 2 && pin.length !== 4) && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={step === 2 && pin.length !== 4}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>
              {step === 1 ? "Continue" : "Create Account"}
            </Text>
            <Ionicons
              name={step === 1 ? "arrow-forward" : "checkmark"}
              size={20}
              color="#FFF"
            />
          </TouchableOpacity>

          {step === 1 && (
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/login")}>
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  stepIndicator: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#D1D5DB",
  },
  stepDotActive: {
    backgroundColor: "#4F46E5",
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: "#4F46E5",
  },
  stepText: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  formContainer: {
    flex: 1,
  },
  welcomeContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    lineHeight: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 12,
    height: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
    padding: 0,
  },
  eyeIcon: {
    padding: 4,
  },
  button: {
    backgroundColor: "#4F46E5",
    height: 56,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  loginText: {
    fontSize: 16,
    color: "#6B7280",
  },
  loginLink: {
    fontSize: 16,
    color: "#4F46E5",
    fontWeight: "600",
  },
  pinContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  pinIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  pinSubtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  pinInputContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    position: "relative",
  },
  pinBox: {
    width: 60,
    height: 70,
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    marginHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  pinBoxFilled: {
    borderColor: "#4F46E5",
    backgroundColor: "#EEF2FF",
  },
  pinDigit: {
    fontSize: 28,
    color: "#1F2937",
  },
  pinHiddenInput: {
    position: "absolute",
    width: "100%",
    height: "100%",
    opacity: 0,
  },
  pinToggle: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
  },
  pinToggleText: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 6,
  },
});

export default Register;