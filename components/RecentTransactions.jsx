import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useCategory } from "../context/CategoryContext";
import { Ionicons } from "@expo/vector-icons";

const RecentTransactions = ({
  transactions = [],
  title = "Recent Transactions",
}) => {
  const { width } = useWindowDimensions();
  const { getcategoryById } = useCategory();

  const [transactionList, setTransactionList] = useState([]);

  useEffect(() => {
    loadTransactions();
  }, [transactions]);

  const loadTransactions = async () => {
    try {
      const updatedTransactions = await Promise.all(
        transactions.map(async (item) => {
          const response = await getcategoryById(item.categoryId);

          return {
            ...item,
            category: response?.categories,
          };
        }),
      );

      setTransactionList(updatedTransactions);
    } catch (error) {
      alert(error);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: width * 0.05,
        },
      ]}
    >
      {title && <Text style={styles.heading}>{title}</Text>}

      {transactionList.map((item) => (
        <View key={item._id} style={styles.transactionItem}>
          <View style={styles.logoContainer}>
            <Text style={{ fontSize: 22 }}>
              {item.type === "income" ? (
                <Ionicons
                  name={item.category.icon}
                  size={24}
                  color={item.category.color}
                />
              ) : (
                <Ionicons
                  name={item.category.icon}
                  size={24}
                  color={item.category.color}
                />
              )}
            </Text>
          </View>

          <View style={styles.details}>
            <Text style={styles.transactionTitle}>{item.note}</Text>

            {/* Category */}
            <Text
              style={{
                color: item.category?.color || "#666",
                fontSize: 14,
                marginTop: 2,
              }}
            >
              {item.category?.categoryName || "No Category"}
            </Text>

            <Text style={styles.transactionDate}>
              {new Date(item.transactionDate).toLocaleDateString()}
            </Text>
          </View>

          <Text
            style={[
              styles.amount,
              {
                color: item.type === "expense" ? "#E53935" : "#16A34A",
              },
            ]}
          >
            {item.type === "expense" ? "-" : "+"} Rs {item.amount}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingBottom: 20,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A3C5E",
    marginBottom: 15,
  },

  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F2F5",
  },

  logoContainer: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  details: {
    flex: 1,
    marginRight: 10,
  },

  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A3C5E",
  },

  transactionDate: {
    fontSize: 13,
    color: "#8A94A6",
    marginTop: 4,
  },

  amount: {
    fontSize: 16,
    fontWeight: "700",
  },
});

export default RecentTransactions;
