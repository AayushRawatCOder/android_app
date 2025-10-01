// src/screens/profile/DigitOneSingleDigitScreen/DigitOneSingleDigitScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { styles } from "./SingleDigitScreen.styles.ts";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationProps } from "../../../types";
import backarrow from '../../../assets/icons/backarrow.png'
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

interface PointEntry {
  id: number;
  points: string;
}

interface RouteParams {
  time: string;
  game?: any;
}

const DigitOneSingleDigitScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const route = useRoute();
  const { time, game } = route.params as RouteParams;
  
  const [pointEntries, setPointEntries] = useState<PointEntry[]>([
    { id: 1, points: "" },
    { id: 2, points: "" },
    { id: 3, points: "" },
    { id: 4, points: "" },
    { id: 5, points: "" },
    { id: 6, points: "" },
    { id: 7, points: "" },
    { id: 8, points: "" },
    { id: 9, points: "" },
    { id: 0, points: "" },
  ]);
  
  const [activeTab, setActiveTab] = useState("Points");

  const updatePoints = (id: number, points: string) => {
    setPointEntries(prev => 
      prev.map(entry => 
        entry.id === id ? { ...entry, points } : entry
      )
    );
  };

  const handleSubmit = () => {
    // Handle submit logic
    console.log("Submitting points:", pointEntries);
    // You can add API call or navigation logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{time} - SINGLE DIGIT</Text>
        <View style={styles.balanceContainer}>
          <Image source={WalletIcon} style={styles.illusImage2} />
          <Text style={styles.balanceIcon}>₹</Text>
          <Text style={styles.balanceText}>100.0</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Point Entries Grid */}
        <View style={styles.entriesGrid}>
          {pointEntries.map((entry, index) => (
            <View key={entry.id} style={styles.pointRow}>
              <View style={styles.numberCircle}>
                <Text style={styles.numberText}>{entry.id}</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter Points"
                placeholderTextColor="#999"
                value={entry.points}
                onChangeText={(text) => updatePoints(entry.id, text.replace(/[^0-9]/g, ''))}
                keyboardType="numeric"
              />
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "Bids" && styles.activeTab]}
            onPress={() => setActiveTab("Bids")}
          >
            <Text style={[styles.tabText, activeTab === "Bids" && styles.activeTabText]}>
              Bids
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "Points" && styles.activeTab]}
            onPress={() => setActiveTab("Points")}
          >
            <Text style={[styles.tabText, activeTab === "Points" && styles.activeTabText]}>
              Points
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DigitOneSingleDigitScreen;