import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../utils/serverApi";
import { useAuth } from "./AuthContext";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const { user } = useAuth();
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  const getCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("/categories/getAll");
      setCategory(res.data.categories);
    } catch (error) {
      alert(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      getCategories();
    } else {
      setCategory([]);
      setLoading(false);
    }
  }, [user]);



  const addCategory = async (category) => {
    try {
      const res = await api.post("/categories/create", category);
      setCategory([...category, res.data.categories]);
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  const deleteCategory = async (id) => {
    try {
      const res = await api.delete(`/categories/delete/${id}`);
      setCategory(res.data);
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  const getcategoryById = async (id) => {
    try {
      const res = await api.get(`/categories/get/${id}`);
      return res.data;
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };


  return (
    <CategoryContext.Provider
      value={{
        getCategories,
        category,
        loading,
        addCategory,
        deleteCategory,
        getcategoryById,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => useContext(CategoryContext);