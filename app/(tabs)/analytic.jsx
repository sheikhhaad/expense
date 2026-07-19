import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
  Dimensions,
} from "react-native";
import { BarChart, LineChart } from "react-native-chart-kit";
import { Ionicons } from "@expo/vector-icons";
import api from "../../utils/serverApi";
import AnalyticHeader from "../../components/AnalyticHeader";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - 40;

const Analytic = () => {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);

  const getAnalytics = async () => {
    try {
      setLoading(true);
      const currentDate = new Date();
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();

      const res = await api.get(
        `/transactions/analytics?month=${month}&year=${year}`,
      );
      setAnalytics(res.data);
    } catch (error) {
      alert(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAnalytics();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#6C3DE8" />
        <Text style={styles.loaderText}>Loading analytics…</Text>
      </View>
    );
  }

  const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(108, 61, 232, ${opacity})`,
    labelColor: () => "#888",
    style: { borderRadius: 16 },
    propsForDots: {
      r: "5",
      strokeWidth: "2",
      stroke: "#6C3DE8",
    },
    propsForBackgroundLines: {
      strokeDasharray: "4",
      stroke: "#E5E7EB",
    },
  };

  /* ───── expense percentage bar ───── */
  const expensePercent =
    analytics?.income > 0
      ? Math.min((analytics.expense / analytics.income) * 100, 100)
      : 0;

  /* ───── header rendered once as ListHeaderComponent ───── */
  const renderHeader = () => (
    <>
      {/* ── Summary Progress ── */}
      <View style={styles.progressCard}>
        <View style={styles.progressLabelRow}>
          <Text style={styles.progressLabel}>Expense vs Income</Text>
          <Text style={styles.progressPercent}>
            {Math.round(expensePercent)}%
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${expensePercent}%`,
                backgroundColor: expensePercent > 80 ? "#EF4444" : "#6C3DE8",
              },
            ]}
          />
        </View>
        <Text style={styles.progressSub}>
          {expensePercent > 80
            ? "⚠️  High spending this month"
            : "✅  Spending within budget"}
        </Text>
      </View>

      {/* ── Last 3 Months Bar Chart ── */}
      {analytics?.last3Months && (
        <View style={styles.chartCard}>
          <View style={styles.chartHeaderRow}>
            <Ionicons name="bar-chart-outline" size={18} color="#6C3DE8" />
            <Text style={styles.sectionTitle}>Last 3 Months</Text>
          </View>
          <BarChart
            data={analytics.last3Months}
            width={CHART_WIDTH - 32}
            height={200}
            yAxisLabel="Rs."
            chartConfig={chartConfig}
            style={styles.chartInner}
            fromZero
            showValuesOnTopOfBars
          />
        </View>
      )}

      {/* ── Monthly Spending Trend ── */}
      {analytics?.monthlyTrend && (
        <View style={styles.chartCard}>
          <View style={styles.chartHeaderRow}>
            <Ionicons name="trending-up-outline" size={18} color="#6C3DE8" />
            <Text style={styles.sectionTitle}>Monthly Trend</Text>
          </View>
          <LineChart
            data={analytics.monthlyTrend}
            width={CHART_WIDTH - 32}
            height={200}
            yAxisLabel="Rs."
            chartConfig={{
              ...chartConfig,
              color: (opacity = 1) => `rgba(108, 61, 232, ${opacity})`,
            }}
            bezier
            style={styles.chartInner}
          />
        </View>
      )}

      {/* ── Section heading ── */}
      <View style={styles.categoryHeadingRow}>
        <Ionicons name="pie-chart-outline" size={18} color="#6C3DE8" />
        <Text style={styles.sectionTitle}>Expense by Category</Text>
      </View>
    </>
  );

  /* ───── empty state ───── */
  const renderEmpty = () => (
    <View style={styles.emptyBox}>
      <Ionicons name="folder-open-outline" size={48} color="#C4B5FD" />
      <Text style={styles.emptyText}>No category data yet</Text>
    </View>
  );

  /* ───── category card ───── */
  const renderItem = ({ item }) => {
    const percent =
      analytics?.expense > 0
        ? Math.round((item.amount / analytics.expense) * 100)
        : 0;

    return (
      <View style={styles.categoryCard}>
        {/* Icon circle */}
        <View
          style={[styles.iconCircle, { backgroundColor: item.color + "22" }]}
        >
          <Ionicons
            name={item.icon || "receipt-outline"}
            size={22}
            color={item.color || "#F97316"}
          />
        </View>

        {/* Name + bar */}
        <View style={styles.categoryInfo}>
          <View style={styles.categoryTopRow}>
            <Text style={styles.categoryName}>{item.name}</Text>
            <Text style={styles.categoryAmount}>
              Rs. {item.amount.toLocaleString()}
            </Text>
          </View>
          <View style={styles.categoryTrack}>
            <View
              style={[
                styles.categoryFill,
                {
                  width: `${percent}%`,
                  backgroundColor: item.color || "#F97316",
                },
              ]}
            />
          </View>
          <Text style={styles.categoryPercent}>{percent}% of expenses</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.root}>
      {/* Separate header component */}
      <AnalyticHeader analytics={analytics} />

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={analytics?.expenseByCategory || []}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Analytic;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F3F4F8",
  },

  /* ── loader ── */
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F8",
    gap: 12,
  },
  loaderText: {
    fontSize: 15,
    color: "#888",
  },

  /* ── list ── */
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 20,
  },

  /* ── progress card ── */
  progressCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#6C3DE8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  progressLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  progressLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },
  progressPercent: {
    fontSize: 15,
    fontWeight: "700",
    color: "#6C3DE8",
  },
  progressTrack: {
    height: 10,
    backgroundColor: "#EDE9FE",
    borderRadius: 99,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    borderRadius: 99,
  },
  progressSub: {
    fontSize: 13,
    color: "#6B7280",
  },

  /* ── chart card ── */
  chartCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#6C3DE8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  chartHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  chartInner: {
    borderRadius: 12,
    marginLeft: -8,
  },

  /* ── section heading ── */
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1F2937",
  },
  categoryHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
    marginTop: 4,
  },

  /* ── category card ── */
  categoryCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  categoryAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#374151",
  },
  categoryTrack: {
    height: 6,
    backgroundColor: "#F3F4F6",
    borderRadius: 99,
    overflow: "hidden",
    marginBottom: 4,
  },
  categoryFill: {
    height: "100%",
    borderRadius: 99,
  },
  categoryPercent: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  /* ── empty ── */
  emptyBox: {
    alignItems: "center",
    paddingVertical: 40,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    color: "#A78BFA",
    fontWeight: "500",
  },
});
