import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Loading from "../../components/Loading";
import { useAuth } from "../../context/AuthContext";

const ProfileScreen = ({
  userName = "John Smith",
  userEmail = "johnsmith@gmail.com",
}) => {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  if (loading || !user) {
    return <Loading message="Loading profile..." />;
  }

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This action cannot be undone. All data will be permanently deleted.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
        },
      ],
    );
  };

  const handleOptionPress = (title) => {
    if (title === "Account Details") {
      router.push("/accountDetail");
    } else if (title === "Terms & Conditions") {
      router.push("/termsAndConditions");
    } else {
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=68" }} // Placeholder - replace with real image
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.cameraIcon}>
              <Ionicons name="camera-outline" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>{user?.fullName}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Account Details Section */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.option}
            onPress={() => handleOptionPress("Account Details")}
          >
            <Ionicons name="person-outline" size={24} color="#333" />
            <Text style={styles.optionText}>Account Details</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={() => handleOptionPress("Change Password")}
          >
            <Ionicons name="key-outline" size={24} color="#333" />
            <Text style={styles.optionText}>Change Password</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Security / Others */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.option}
            onPress={() => handleOptionPress("Terms & Conditions")}
          >
            <Ionicons name="document-text-outline" size={24} color="#333" />
            <Text style={styles.optionText}>Terms & Conditions</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.option} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#FF9500" />
            <Text style={[styles.optionText, { color: "#FF9500" }]}>
              Logout
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.option} onPress={handleDeleteAccount}>
            <Ionicons name="trash-outline" size={24} color="#FF3B30" />
            <Text style={[styles.optionText, { color: "#FF3B30" }]}>
              Delete Account
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
  },
  cameraIcon: {
    position: "absolute",
    bottom: 4,
    right: 4,
    backgroundColor: "#1A297D",
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A297D",
  },
  userEmail: {
    fontSize: 15,
    color: "#666",
    marginTop: 4,
  },
  section: {
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: "hidden",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  optionText: {
    flex: 1,
    fontSize: 17,
    marginLeft: 16,
    color: "#333",
    fontWeight: "500",
  },
});

export default ProfileScreen;
