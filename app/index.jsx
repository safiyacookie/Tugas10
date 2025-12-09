// app/index.jsx
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import { storage } from "../src/storage/mmkv";
import { asyncStore } from "../src/storage/asyncStore";

export default function Index() {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      // Coba baca dari MMKV dulu
      let userData = storage.getString("user");

      // Kalau MMKV kosong, coba AsyncStorage
      if (!userData) {
        userData = await asyncStore.get("user");
      }

      setLoggedIn(!!userData);
      setReady(true);
    };

    checkLogin();
  }, []);

  if (!ready) {
    return (
      <View
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (loggedIn) {
    return <Redirect href="/mahasiswa" />;
  }

  return <Redirect href="/login" />;
}
