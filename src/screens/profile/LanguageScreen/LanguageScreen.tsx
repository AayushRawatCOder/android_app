// LanguageScreen.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

const languages = [
  "English",
  "हिन्दी",
  "मराठी",
  "ગુજરાતી",
  "తెలుగు",
  "ಕನ್ನಡ",
  "தமிழ்",
  "বাংলা",
  "Português",
  "Español",
  "Français",
  "Deutsch",
  "日本語",
  "한국어",
  "中文 (简体)",
  "中文 (繁體)",
  "Русский",
  "اردو",
  "فارسی",
  "العربية",
];

const LanguageScreen = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const handleSave = () => {
    // 👇 You can integrate i18n or AsyncStorage here
    Alert.alert(`Language set to: ${selectedLanguage}`);
  };

  return (
    <>
     <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="white" />
        <Text style={styles.headerText}>LANGUAGE</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Language Setting</Text>
        <FlatList
          data={languages}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.option}
              onPress={() => setSelectedLanguage(item)}
            >
              <Text style={styles.optionText}>{item}</Text>
              <Ionicons
                name={
                  selectedLanguage === item ? "radio-button-on" : "radio-button-off"
                }
                size={22}
                color={selectedLanguage === item ? "#d32f2f" : "gray"}
              />
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
  </>
);
}

export default LanguageScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#yourBackgroundColor', // Add a background color if needed
  },
  container: {
    flex: 1,
    backgroundColor: "#d0e2d0",
    padding: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#d32f2f",
    padding: 12,
    borderRadius: 5,
  },
  headerText: {
    color: "white",
    fontSize: 16,
    marginLeft: 10,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 8,
    marginTop: 15,
    padding: 10,
    flex: 1,
    elevation: 4,
  },
  cardTitle: {
    backgroundColor: "#d32f2f",
    color: "white",
    textAlign: "center",
    paddingVertical: 8,
    borderRadius: 5,
    fontWeight: "bold",
    fontSize: 14,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  optionText: {
    fontSize: 15,
    color: "#333",
  },
  saveButton: {
    backgroundColor: "#d32f2f",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  saveButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
