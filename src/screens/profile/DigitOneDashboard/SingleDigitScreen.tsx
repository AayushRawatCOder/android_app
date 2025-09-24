// src/screens/profile/SingleDigitScreen/SingleDigitScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { styles } from "./SingleDigitScreen.styles.ts";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationProps } from "../../../types";

interface PointEntry {
  id: number;
  points: string;
}

interface RouteParams {
  time: string;
  game?: any;
}

const SingleDigitScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const route = useRoute();
  const { time, game } = route.params as RouteParams;
  
  const [pointEntries, setPointEntries] = useState<PointEntry[]>([
    { id: 1, points: "" },
    { id: 2, points: "" },
    { id: 3, points: "" },
    { id: 4, points: "" },
    { id: 5, points: "" },
  ]);
  
  const [activeTab, setActiveTab] = useState("Points");

  const updatePoints = (id: number, points: string) => {
    setPointEntries(prev => 
      prev.map(entry => 
        entry.id === id ? { ...entry, points } : entry
      )
    );
  };

  const addMoreEntry = () => {
    const newId = Math.max(...pointEntries.map(e => e.id)) + 1;
    setPointEntries(prev => [...prev, { id: newId, points: "" }]);
  };

  const handleSubmit = () => {
    // Handle submit logic
    console.log("Submitting points:", pointEntries);
    // You can add API call or navigation logic here
  };

  // Generate numbers 0-9 for single digit selection
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{time} - SINGLE DIGIT</Text>
        <Text style={styles.balance}>₹ 100</Text>
      </View>

      {/* Game Info if available */}
      {game && (
        <View style={styles.gameInfo}>
          <Text style={styles.gameStatus}>
            Status: {game.status}
          </Text>
          <Text style={styles.bidTime}>
            Last Bid Time: {game.bidTime}
          </Text>
        </View>
      )}

      <ScrollView style={styles.content}>
        {/* Digit Selection Grid */}
        <View style={styles.digitGrid}>
          <Text style={styles.sectionTitle}>Select Single Digit</Text>
          <View style={styles.grid}>
            {digits.map((digit) => (
              <TouchableOpacity 
                key={digit} 
                style={styles.digitButton}
                onPress={() => {
                  // Auto-fill the first empty point entry
                  const emptyEntry = pointEntries.find(entry => entry.points === "");
                  if (emptyEntry) {
                    updatePoints(emptyEntry.id, digit.toString());
                  }
                }}
              >
                <Text style={styles.digitText}>{digit}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Point Entries */}
        <View style={styles.entriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Point Entries</Text>
            <TouchableOpacity onPress={addMoreEntry}>
              <Text style={styles.addMoreText}>+ Add More</Text>
            </TouchableOpacity>
          </View>
          
          {pointEntries.map((entry, index) => (
            <View key={entry.id} style={styles.pointRow}>
              <View style={styles.pointLabel}>
                <Text style={styles.pointNumber}>{index + 1}</Text>
                <Text style={styles.pointText}>Enter Points</Text>
              </View>
              <View style={styles.pointInputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="0"
                  value={entry.points}
                  onChangeText={(text) => updatePoints(entry.id, text.replace(/[^0-9]/g, ''))}
                  keyboardType="numeric"
                  maxLength={2}
                />
                <TouchableOpacity 
                  style={styles.clearButton}
                  onPress={() => updatePoints(entry.id, "")}
                >
                  <Text style={styles.clearText}>×</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Summary Section */}
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Points:</Text>
            <Text style={styles.summaryValue}>
              {pointEntries.reduce((total, entry) => total + (parseInt(entry.points) || 0), 0)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount:</Text>
            <Text style={styles.summaryValue}>
              ₹{pointEntries.reduce((total, entry) => total + (parseInt(entry.points) || 0), 0) * 10}
            </Text>
          </View>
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

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.clearAllButton} onPress={() => {
            setPointEntries(prev => prev.map(entry => ({ ...entry, points: "" })));
          }}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>SUBMIT</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SingleDigitScreen;