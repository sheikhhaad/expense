import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useCategory } from "../../context/CategoryContext";
import api from "../../utils/serverApi";
import { useTransaction } from "../../context/TransactionContext";
import Loading from "../../components/Loading";

const NewTransaction = () => {
  const { category, loading } = useCategory();
  const { dashboard, getDashboard, getTransactions } = useTransaction();
  const [isExpense, setIsExpense] = useState(true);

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("");

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const [income, setIncome] = useState([]);
  const [expense, setExpense] = useState([]);

  // Separate categories whenever category changes
  useEffect(() => {
    if (category && category.length > 0) {
      const expenseData = category.filter((item) => item.type === "expense");

      const incomeData = category.filter((item) => item.type === "income");

      setExpense(expenseData);
      setIncome(incomeData);

      // Default selected category
      if (expenseData.length > 0) {
        setSelectedCategory(expenseData[0]._id);
      }
    }
  }, [category]);

  // Change default category when switching tabs
  useEffect(() => {
    if (isExpense) {
      if (expense.length > 0) {
        setSelectedCategory(expense[0]._id);
      }
    } else {
      if (income.length > 0) {
        setSelectedCategory(income[0]._id);
      }
    }
  }, [isExpense, expense, income]);

  if (loading) {
    return <Loading message="Loading categories..." />;
  }

  const currentCategories = isExpense ? expense : income;

  const onChangeDate = (event, selectedDate) => {
    setShowPicker(false);

    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSave = async () => {
    if (!amount || !description || !selectedCategory) {
      alert("Please fill all the fields");
      return;
    }

    const amountValue = Number(amount);

    if (isNaN(amountValue) || amountValue <= 0) {
      alert("Enter a valid amount");
      return;
    }

    // Income/Expense check
    if (isExpense && amountValue > Number(dashboard?.balance || 0)) {
      alert("Insufficient Balance");
      return;
    }

    const transaction = {
      type: isExpense ? "expense" : "income",
      amount: amountValue,
      note: description,
      categoryId: selectedCategory,
      transactionDate: date.toISOString(),
    };

    try {
      const res = await api.post("/transactions/create", transaction);

      alert("Transaction Saved 🎉");

      // Refetch dashboard and transactions
      getDashboard();
      getTransactions();

      setAmount("");
      setDescription("");
      setSelectedCategory("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save transaction");
    }
  };

  return (
    <ScrollView>
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, isExpense && styles.activeTab]}
          onPress={() => setIsExpense(true)}
        >
          <Text style={[styles.tabText, isExpense && styles.activeTabText]}>
            Expense
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, !isExpense && styles.activeTab]}
          onPress={() => setIsExpense(false)}
        >
          <Text style={[styles.tabText, !isExpense && styles.activeTabText]}>
            Income
          </Text>
        </TouchableOpacity>
      </View>

      {/* Amount */}
      <View style={styles.amountContainer}>
        <Text style={styles.dollarSign}>Rs</Text>

        <TextInput
          style={styles.amountInput}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="0"
        />
      </View>

      {/* Description */}
      <View style={styles.descriptionContainer}>
        <TextInput
          style={styles.descriptionInput}
          value={description}
          onChangeText={setDescription}
          placeholder="Enter description..."
          multiline
        />
      </View>

      {/* Date */}
      <View style={styles.dateContainer}>
        <Ionicons
          name="calendar-outline"
          size={22}
          color="#666"
          style={{ marginRight: 10 }}
        />

        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
        </TouchableOpacity>

        <Ionicons name="chevron-forward-outline" size={20} color="#666" />
      </View>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}

      <Text style={styles.sectionTitle}>SELECT CATEGORY</Text>

      {/* Categories */}
      <ScrollView contentContainerStyle={styles.categoriesContainer}>
        <View style={styles.categoriesGrid}>
          {currentCategories.map((cat) => (
            <TouchableOpacity
              key={cat._id}
              style={styles.categoryItem}
              onPress={() => setSelectedCategory(cat._id)}
            >
              <View
                style={[
                  styles.iconCircle,
                  selectedCategory === cat._id && styles.selectedIconCircle,
                ]}
              >
                <Ionicons
                  name={cat.icon || "apps"}
                  size={28}
                  color={selectedCategory === cat._id ? "#1A297D" : "#666"}
                />
              </View>

              <Text
                style={[
                  styles.categoryName,
                  selectedCategory === cat._id && styles.selectedCategoryName,
                ]}
              >
                {cat.categoryName}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Save */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>
    </SafeAreaView>
      </ScrollView>
  );
};

export default NewTransaction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },

  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#f1f3f5",
    margin: 16,
    borderRadius: 50,
    padding: 4,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 50,
  },

  activeTab: {
    backgroundColor: "#fff",
    elevation: 3,
  },

  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
  },

  activeTabText: {
    color: "#000",
  },

  amountContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },

  dollarSign: {
    fontSize: 40,
    fontWeight: "700",
    color: "#1A297D",
    marginRight: 10,
  },

  amountInput: {
    fontSize: 40,
    fontWeight: "700",
    color: "#1A297D",
    minWidth: 180,
    textAlign: "center",
  },

  descriptionContainer: {
    marginHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  descriptionInput: {
    fontSize: 16,
    minHeight: 60,
  },

  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  dateText: {
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 16,
    marginBottom: 10,
    color: "#1A297D",
  },

  categoriesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  categoryItem: {
    width: "23%",
    alignItems: "center",
    marginBottom: 24,
  },

  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: "#f1f3f5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  selectedIconCircle: {
    borderWidth: 2,
    borderColor: "#1A297D",
    backgroundColor: "#fff",
  },

  categoryName: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
  },

  selectedCategoryName: {
    color: "#1A297D",
    fontWeight: "700",
  },

  saveButton: {
    backgroundColor: "#1f2937",
    marginHorizontal: 16,
    marginBottom: 20,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
