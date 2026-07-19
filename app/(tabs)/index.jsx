import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import RecentTransactions from "../../components/RecentTransactions";
import { useAuth } from "../../context/AuthContext";
import { useTransaction } from "../../context/TransactionContext";
import Loading from "../../components/Loading";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const BalanceCard = () => {
  const router = useRouter();

  const { user, loading: authLoading, getUser } = useAuth();

  const {
    dashboard,
    getDashboard,
    getTransactions,
    transactions,
    loading: transactionLoading,
  } = useTransaction();

  const [refreshing, setRefreshing] = useState(false);
  const [checkingToken, setCheckingToken] = useState(true);

  // Check token once
  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem("token");

        if (!token) {
          router.replace("/login");
          return;
        }
      } catch (error) {
        console.log(error);
      } finally {
        setCheckingToken(false);
      }
    };

    checkToken();
  }, [user]);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);

      await Promise.all([getDashboard(), getTransactions(), getUser()]);
    } catch (error) {
      alert(error.message || "Something went wrong");
    } finally {
      setRefreshing(false);
    }
  };

  if (checkingToken || authLoading || transactionLoading || !user) {
    return <Loading message="Updating your dashboard..." />;
  }

  return (
    <>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <LinearGradient
          colors={["#4FACFE", "white"]}
          start={{ x: 0, y: 0.2 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientContainer}
        >
          {/* Current Balance Section */}
          <View style={styles.balanceSection}>
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceTitle}>Current Balance</Text>
              <TouchableOpacity>
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color="#ffffff"
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.balanceAmount}>PKR {dashboard.balance}</Text>
          </View>

          {/* Credit Card */}
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              {/* Card Top Row */}
              <View style={styles.cardTop}>
                <Text style={styles.cardLabel}>Balance</Text>
                <Text style={styles.visaLogo}>VISA</Text>
              </View>

              {/* Card Balance */}
              <Text style={styles.cardBalance}>{dashboard.balance}</Text>

              {/* Chip + Contactless */}
              <View style={styles.chipContainer}>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>💳</Text>
                </View>
                <Ionicons
                  name="wifi"
                  size={18}
                  color="#fff"
                  style={{ transform: [{ rotate: "90deg" }] }}
                />
              </View>

              {/* Card Number */}
              <Text style={styles.cardNumber}>•••• •••• •••• 1234</Text>

              {/* Expiry */}
              <View style={styles.cardFooter}>
                <Text style={styles.expiryLabel}>Expired Date</Text>
                <Text style={styles.expiryDate}>10/24</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Header */}

        <RecentTransactions transactions={transactions} />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    padding: 20,
    overflow: "hidden",
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  balanceSection: {
    marginBottom: 25,
  },
  balanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  balanceTitle: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "500",
  },
  balanceAmount: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#ffffff",
    marginTop: 6,
  },
  cardContainer: {
    alignItems: "center",
    // positionL
  },
  card: {
    width: "100%",
    height: 200,
    backgroundColor: "#4A2C8A",
    borderRadius: 20,
    padding: 20,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  visaLogo: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 3,
  },
  cardBalance: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
  },
  chipContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  chip: {
    width: 50,
    height: 35,
    backgroundColor: "#FFD700",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: {
    fontSize: 18,
  },
  cardNumber: {
    color: "#fff",
    fontSize: 17,
    letterSpacing: 3,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  expiryLabel: {
    color: "#ddd",
    fontSize: 12,
  },
  expiryDate: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default BalanceCard;
