// src/storage/asyncStore.js
import AsyncStorage from "@react-native-async-storage/async-storage";

export const asyncStore = {
  set: async (key, value) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.log("AsyncStorage set error:", e);
    }
  },
  get: async (key) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null ? value : undefined;
    } catch (e) {
      console.log("AsyncStorage get error:", e);
      return undefined;
    }
  },
  delete: async (key) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.log("AsyncStorage delete error:", e);
    }
  },
};
