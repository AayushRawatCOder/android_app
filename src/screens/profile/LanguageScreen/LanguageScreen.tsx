// LanguageScreen.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from "../../../types";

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

const LanguageScreen : React.FC<NavigationProps> = ({ navigation})=>{
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const handleSave = () => {
    // 👇 You can integrate i18n or AsyncStorage here
    Alert.alert(`Language set to: ${selectedLanguage}`);
  };

   const handleBack = () => {
    navigation.goBack();
  };

  return (
    <>
     <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
         <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                  <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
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
                color={selectedLanguage === item ? "#D70F2F" : "gray"}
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
    backgroundColor: '#F5F5F5',
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#D70F2F',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems:'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height:90,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    marginRight: 8,
    fontWeight: 'bold',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 400,
    color: '#FFFFFF',
    letterSpacing: 1,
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
    backgroundColor: "#D70F2F",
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
    backgroundColor: "#D70F2F",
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
