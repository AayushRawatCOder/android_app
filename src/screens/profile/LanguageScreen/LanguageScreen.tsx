import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, Image } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from "../../../types";
import backarrow from '../../../assets/icons/backarrow.png'


const languages = [
  "English",
  "हिन्दी",
  "मराठी",
  "ગુજરાતી",
  "తెలుగు",
  "ಕನ್ನಡ",
  "বাংলা",
  "Português",
];

const LanguageScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LANGUAGE</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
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
                <View style={[
                  styles.radioCircle,
                  selectedLanguage === item && styles.radioCircleSelected
                ]}>
                  {selectedLanguage === item && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default LanguageScreen;


import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F0EB",
  },
  header: {
    flexDirection: "row",
    alignItems: 'flex-end',
    backgroundColor: "#D32F2F",
    paddingVertical: 14,
    paddingHorizontal: 12,
    height:90
  },
  backIcon: {
    fontSize: 20,
    color: "#fff",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    textTransform: "uppercase",
  },
  placeholder: {
    width: 20,
  },
  content: {
    flex: 1,
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  cardTitle: {
    backgroundColor: "#D32F2F",
    color: "#fff",
    fontWeight: "600",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    fontSize: 14,
    textAlign: "center",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  optionText: {
    fontSize: 14,
    color: "#333",
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
  },
  radioCircleSelected: {
    borderColor: "#D32F2F",
  },
  radioDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "#D32F2F",
  },
});