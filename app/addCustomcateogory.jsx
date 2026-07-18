import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import api from "../utils/serverApi";

const AddCustomCategory = () => {
  const [categoryName, setCategoryName] = useState(null);
  const [type, setType] = useState(null);
  const [icon, setIcon] = useState(null);
  const [color, setColor] = useState(null);

  const handleSave = async () => {
    try {
      const body = {
        categoryName,
        type,
        icon,
        color,
      };

      if (!categoryName || !type || !icon || !color) {
        return alert("Please fill all the fields");
      }
      const res = await api.post(`/categories/create`, body);
      alert("Category created successfully");
      setCategoryName(null);
      setType(null);
      setIcon(null);
      setColor(null);
    } catch (error) {
      alert(error?.response?.data?.message || error.message);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Add Category</Text>

      <Text style={styles.label}>Category Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Salary"
        value={categoryName}
        onChangeText={setCategoryName}
      />

      <Text style={styles.label}>Type</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeButton, type === "expense" && styles.activeButton]}
          onPress={() => setType("expense")}
        >
          <Text
            style={[styles.typeText, type === "expense" && styles.activeText]}
          >
            Expense
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeButton, type === "income" && styles.activeButton]}
          onPress={() => setType("income")}
        >
          <Text
            style={[styles.typeText, type === "income" && styles.activeText]}
          >
            Income
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Icon</Text>
      <TextInput
        style={styles.input}
        placeholder="wallet"
        value={icon}
        onChangeText={setIcon}
      />

      <Text style={styles.label}>Color</Text>
      <TextInput
        style={styles.input}
        placeholder="#22C55E"
        value={color}
        onChangeText={setColor}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save Category</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default AddCustomCategory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  typeButton: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  activeButton: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  typeText: {
    color: "#333",
    fontWeight: "600",
  },

  activeText: {
    color: "#fff",
  },

  saveButton: {
    backgroundColor: "#111827",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },

  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
