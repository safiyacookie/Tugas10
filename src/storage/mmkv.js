// src/storage/mmkv.js
import { MMKV } from "react-native-mmkv";
import { Platform } from "react-native";

let storage;

if (Platform.OS === "android" || Platform.OS === "ios") {
  try {
    // Coba pakai MMKV beneran
    const mmkv = new MMKV();

    storage = {
      set: (key, value) => {
        mmkv.set(key, value);
      },
      getString: (key) => {
        return mmkv.getString(key) ?? undefined;
      },
      delete: (key) => {
        mmkv.delete(key);
      },
    };
  } catch (e) {
    console.warn(
      "[MMKV] Native module tidak ditemukan, pakai fallback in-memory.",
      e
    );

    const data = {};

    storage = {
      set: (key, value) => {
        data[key] = value;
      },
      getString: (key) => {
        const v = data[key];
        return typeof v === "string" ? v : undefined;
      },
      delete: (key) => {
        delete data[key];
      },
    };
  }
} else {
  console.warn("[MMKV] Platform bukan Android/iOS, pakai fallback in-memory.");

  const data = {};

  storage = {
    set: (key, value) => {
      data[key] = value;
    },
    getString: (key) => {
      const v = data[key];
      return typeof v === "string" ? v : undefined;
    },
    delete: (key) => {
      delete data[key];
    },
  };
}

export { storage };
