import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const AnalyticHeader = ({ analytics }) => {
  const now = new Date();
  const monthName = MONTH_NAMES[now.getMonth()];
  const year = now.getFullYear();

  const income  = analytics?.income  ?? 0;
  const expense = analytics?.expense ?? 0;
  const balance = analytics?.balance ?? 0;
  const savingRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="light" backgroundColor="#6C3DE8" />
      <LinearGradient
        colors={["#6C3DE8", "#9B6DFF", "#C084FC"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Top Row */}
        <View style={styles.topRow}>
          <View>
            <Text style={styles.pageTitle}>Analytics</Text>
            <View style={styles.periodRow}>
              <Ionicons name="calendar-outline" size={13} color="rgba(255,255,255,0.8)" />
              <Text style={styles.period}> {monthName} {year}</Text>
            </View>
          </View>
          <View style={styles.savingBadge}>
            <Ionicons name="trending-up" size={14} color="#6C3DE8" />
            <Text style={styles.savingText}>{savingRate}% saved</Text>
          </View>
        </View>

        {/* Balance Pill */}
        <View style={styles.balancePill}>
          <Text style={styles.balanceLabel}>Net Balance</Text>
          <Text style={styles.balanceValue}>
            Rs. {balance.toLocaleString()}
          </Text>
        </View>

        {/* Income / Expense Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: "rgba(16,185,129,0.2)" }]}>
              <Ionicons name="arrow-down-circle" size={20} color="#34D399" />
            </View>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={styles.statValue}>Rs. {income.toLocaleString()}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: "rgba(249,115,22,0.2)" }]}>
              <Ionicons name="arrow-up-circle" size={20} color="#FB923C" />
            </View>
            <Text style={styles.statLabel}>Expense</Text>
            <Text style={styles.statValue}>Rs. {expense.toLocaleString()}</Text>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default AnalyticHeader;

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#6C3DE8",
  },
  gradient: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },

  /* ---- top row ---- */
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  periodRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  period: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
  },
  savingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 4,
  },
  savingText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6C3DE8",
  },

  /* ---- balance pill ---- */
  balancePill: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  balanceLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 4,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },

  /* ---- stats row ---- */
  statsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    gap: 6,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  divider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginVertical: 4,
  },
});
