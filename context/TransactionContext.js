import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../utils/serverApi";
import { useAuth } from "./AuthContext";

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
    recentTransactions: [],
  });

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dashboard Data
  const getDashboard = async () => {
    try {
      const res = await api.get("/transactions/userBalance");
      setDashboard(res.data);
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  // All Transactions
  const getTransactions = async () => {
    try {
      const res = await api.get("/transactions/getAll");
      setTransactions(res.data.transactions);
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  const fetchTransactionData = async () => {
    try {
      setLoading(true);
      await Promise.all([getDashboard(), getTransactions()]);
    } catch (error) {
      // Individual catch blocks handle error alerts
    } finally {
      setLoading(false);
    }
  };

  // Add Transaction
  const addTransaction = async (data) => {
    try {
      const res = await api.post("/transactions", data);

      await getDashboard();
      await getTransactions();

      return res.data;
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  // Delete Transaction
  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);

      await getDashboard();
      await getTransactions();
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTransactionData();
    } else {
      setDashboard({
        balance: 0,
        totalIncome: 0,
        totalExpense: 0,
        recentTransactions: [],
      });
      setTransactions([]);
      setLoading(false);
    }
  }, [user]);

  return (
    <TransactionContext.Provider
      value={{
        dashboard,
        transactions,
        loading,
        getDashboard,
        getTransactions,
        fetchTransactionData,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransaction = () => useContext(TransactionContext);