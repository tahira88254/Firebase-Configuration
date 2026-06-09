import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList } from "react-native";
import { signOut } from "firebase/auth";
import { collection, addDoc, query, where, onSnapshot } from "firebase/firestore";

import { auth, db } from "../firebase/config";
import styles from "../styles/styles";

export default function HomeScreen() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const user = auth.currentUser;

  // 🔹 Save note to Firestore
  const handleSave = async () => {
    if (note.trim() === "") return;

    await addDoc(collection(db, "notes"), {
      text: note,
      userId: user.uid,
      email: user.email,
      createdAt: new Date()
    });

    setNote("");
  };

  // 🔹 Fetch notes (real-time)
  useEffect(() => {
    const q = query(
      collection(db, "notes"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotes(list);
    });

    return unsubscribe;
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <View style={styles.container}>
      
      {/* Header */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
        <Text style={styles.title}>Home</Text>

        <TouchableOpacity style={{ backgroundColor: "red", padding: 8, borderRadius: 5 }} onPress={handleLogout}>
          <Text style={{ color: "#fff" }}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Email */}
      <Text style={styles.emailText}>
        LOGGED IN AS:
      </Text>
      <Text style={styles.emailText}>
        {user?.email}
      </Text>

      {/* Input */}
      <TextInput
        placeholder="Type something..."
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />

      {/* Save Button */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save to Firebase</Text>
      </TouchableOpacity>

      {/* Notes List */}
      <Text style={styles.title}>Saved Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: "#eee", padding: 10, marginVertical: 5, borderRadius: 5 }}>
            <Text>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}