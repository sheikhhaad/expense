import React, { useState } from "react";
import { View, TextInput, StyleSheet, ScrollView } from "react-native";
import RecentTransactions from "../../components/RecentTransactions";
import { useTransaction } from "../../context/TransactionContext";
import Loading from "../../components/Loading";

const History = () => {
  const [search, setSearch] = useState("");

  const { transactions, loading } = useTransaction();

  if (loading) {
    return <Loading message="Retrieving transactions..." />;
  }

  const filteredTransactions = transactions.filter((item) =>
    item.note.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <ScrollView>
      <View style={styles.container}>
        <TextInput
          placeholder="Search transactions..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchBar}
        />

        <RecentTransactions transactions={filteredTransactions} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchBar: {
    marginHorizontal: 20,
    marginTop: 20,
    height: 50,
    backgroundColor: "#F5F7FB",
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
});

export default History;
