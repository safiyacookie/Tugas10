// src/screen/MahasiswaListScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebaseConfig";
import { storage } from "../storage/mmkv";
import { asyncStore } from "../storage/asyncStore";
import { router } from "expo-router";

const MahasiswaListScreen = () => {
  const [user, setUser] = useState(null);
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      // 🔎 Coba baca dari MMKV dulu
      let userData = storage.getString("user");

      // Kalau MMKV kosong, coba AsyncStorage
      if (!userData) {
        userData = await asyncStore.get("user");
      }

      if (!userData) {
        router.replace("/login");
        return;
      }

      try {
        const parsed = JSON.parse(userData);
        setUser(parsed);
      } catch (err) {
        console.log("Parse user error:", err);
        router.replace("/login");
        return;
      }

      setLoadingUser(false);
    };

    loadUser();
  }, []);

  const fetchMahasiswa = async () => {
    try {
      const colRef = collection(db, "mahasiswa");
      const snapshot = await getDocs(colRef);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMahasiswa(data);
    } catch (err) {
      console.log("Error fetch mahasiswa:", err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchMahasiswa();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.log("Error signOut:", err);
    }

    // Hapus dari MMKV & AsyncStorage
    storage.delete("user");
    await asyncStore.delete("user");

    router.replace("/login");
  };

  if (loadingUser) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View className="headerRow" style={styles.headerRow}>
        <View>
          <Text style={styles.header}>Data Mahasiswa</Text>
          <Text style={styles.subHeader}>Login sebagai: {user?.email}</Text>
        </View>
        <Button title="Logout" onPress={handleLogout} />
      </View>

      {loadingData ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          style={{ marginTop: 16 }}
          data={mahasiswa}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.nama}>{item.nama}</Text>
              <Text>NIM: {item.nim}</Text>
              <Text>Prodi: {item.prodi}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={{ marginTop: 20, textAlign: "center" }}>
              Belum ada data mahasiswa di Firestore.
            </Text>
          }
        />
      )}
    </View>
  );
};

export default MahasiswaListScreen;

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
    backgroundColor: "#fdfdfd",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
  },
  subHeader: {
    marginTop: 4,
    color: "#555",
  },
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "white",
  },
  nama: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
});
