import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import axios from "axios";
import api from "../utils/serverApi";

const ForgotPinScreen = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const [modalVisible, setModalVisible] = useState(false);

  // Verify Email + Password
  const handleVerify = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Error", "Please enter your email and password.");
      return;
    }
    console.log(email, password);

    try {
      const response = await api.post(`/verify-email`, {
        email,
        password,
      });
      console.log(response.data);

      if (response.data.message === "User found") {
        setModalVisible(true);
      }
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.message || "Email verification failed.",
      );
    }
  };

  // Reset PIN
  const handleVerifyEmail = async () => {
    if (!pin || !confirmPin) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }

    if (pin.length !== 4) {
      Alert.alert("Error", "PIN must be exactly 4 digits.");
      return;
    }

    if (pin !== confirmPin) {
      Alert.alert("Error", "PINs do not match.");
      return;
    }

    try {
      const response = await api.post(`/reset-pin`, {
        email,
        pin,
      });

      if (response.data.success) {
        Alert.alert("Success", "PIN updated successfully.");

        setModalVisible(false);

        router.replace("/login");
      }
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.message || "Unable to reset PIN.",
      );
    }
  };

  return (
    <>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name="shield-lock-outline"
              size={60}
              color="#4F46E5"
            />
          </View>

          <Text style={styles.title}>Forgot PIN?</Text>

          <Text style={styles.subtitle}>
            Enter your registered email and password to verify your identity.
          </Text>

          <View style={styles.inputContainer}>
            <MaterialCommunityIcons
              name="email-outline"
              size={22}
              color="#777"
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputContainer}>
            <MaterialCommunityIcons
              name="lock-outline"
              size={22}
              color="#777"
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              secureTextEntry
              autoCapitalize="none"
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleVerify}>
            <Text style={styles.buttonText}>Verify Email</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.replace("/login")}>
            <Text style={styles.loginText}>← Back to Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Reset PIN Modal */}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <MaterialCommunityIcons
              name="lock-reset"
              size={60}
              color="#4F46E5"
            />

            <Text style={styles.modalTitle}>Reset PIN</Text>

            <Text style={styles.modalSubtitle}>
              Create your new 4 digit PIN.
            </Text>

            <TextInput
              placeholder="New PIN"
              placeholderTextColor="#999"
              keyboardType="number-pad"
              secureTextEntry
              maxLength={4}
              value={pin}
              onChangeText={setPin}
              style={styles.modalInput}
            />

            <TextInput
              placeholder="Confirm PIN"
              placeholderTextColor="#999"
              keyboardType="number-pad"
              secureTextEntry
              maxLength={4}
              value={confirmPin}
              onChangeText={setConfirmPin}
              style={styles.modalInput}
            />

            <TouchableOpacity style={styles.button} onPress={handleVerifyEmail}>
              <Text style={styles.buttonText}>Update PIN</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default ForgotPinScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    padding: 24,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 28,
    elevation: 8,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },

  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginVertical: 15,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingHorizontal: 15,
    marginBottom: 18,
  },

  input: {
    flex: 1,
    height: 55,
    marginLeft: 10,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#4F46E5",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  loginText: {
    marginTop: 25,
    textAlign: "center",
    color: "#4F46E5",
    fontWeight: "600",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 20,
  },

  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 25,
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 15,
  },

  modalSubtitle: {
    color: "#6B7280",
    marginVertical: 15,
  },

  modalInput: {
    width: "100%",
    height: 55,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  cancelText: {
    marginTop: 18,
    color: "#EF4444",
    fontWeight: "600",
  },
});
