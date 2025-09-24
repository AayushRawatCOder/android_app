// src/screens/profile/SingleDigitBulkScreen/SingleDigitBulkScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { styles } from "./SingleDigitBulkScreen.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationProps } from "../../../types";

interface RouteParams {
  time: string;
  game?: any;
}

const SingleDigitBulkScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const route = useRoute();
  const { time, game } = route.params as RouteParams;
  
  const [points, setPoints] = useState("");
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("Points");

  const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  const toggleNumber = (number: number) => {
    setSelectedNumbers(prev =>
      prev.includes(number)
        ? prev.filter(n => n !== number)
        : [...prev, number]
    );
  };

  const selectAllNumbers = () => {
    setSelectedNumbers(numbers);
  };

  const clearAllNumbers = () => {
    setSelectedNumbers([]);
  };

  const handleSubmit = () => {
    // Handle submit logic
    console.log("Submitting bulk:", { 
      time,
      points, 
      selectedNumbers,
      totalAmount: parseInt(points) * selectedNumbers.length 
    });
    // You can add API call or navigation logic here
  };

  // Calculate totals
  const totalPoints = parseInt(points) || 0;
  const totalDigits = selectedNumbers.length;
  const totalAmount = totalPoints * totalDigits;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Navigation */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{time} - SINGLE DIGIT BULK</Text>
        <Text style={styles.balance}>₹ 100</Text>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Time Slot Display - From simpler version */}
        <View style={styles.timeDisplay}>
          <Text style={styles.timeTitle}>Time Slot</Text>
          <Text style={styles.timeValue}>{time}</Text>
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

        {/* Points Input Section */}
        <View style={styles.pointsSection}>
          <Text style={styles.sectionTitle}>Enter Points</Text>
          <TextInput
            style={styles.pointsInput}
            placeholder="Enter Points"
            value={points}
            onChangeText={(text) => setPoints(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
          />
        </View>

        {/* Selection Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton} onPress={selectAllNumbers}>
            <Text style={styles.controlText}>Select All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton} onPress={clearAllNumbers}>
            <Text style={styles.controlText}>Clear All</Text>
          </TouchableOpacity>
        </View>

        {/* Number Grid */}
        <View style={styles.numberGridSection}>
          <Text style={styles.sectionTitle}>Select Digits (0-9)</Text>
          <View style={styles.numberGrid}>
            {numbers.map((number) => (
              <TouchableOpacity
                key={number}
                style={[
                  styles.numberButton,
                  selectedNumbers.includes(number) && styles.selectedNumber,
                ]}
                onPress={() => toggleNumber(number)}
              >
                <Text
                  style={[
                    styles.numberText,
                    selectedNumbers.includes(number) && styles.selectedNumberText,
                  ]}
                >
                  {number}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary Section */}
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Bulk Entry Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Points per Digit:</Text>
            <Text style={styles.summaryValue}>{points || "0"}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Selected Digits:</Text>
            <Text style={styles.summaryValue}>
              {selectedNumbers.length > 0 
                ? selectedNumbers.sort((a, b) => a - b).join(", ")
                : "None"
              }
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Digits:</Text>
            <Text style={styles.summaryValue}>{totalDigits}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Points:</Text>
            <Text style={styles.summaryValue}>{totalPoints * totalDigits}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount:</Text>
            <Text style={[styles.summaryValue, styles.totalAmount]}>
              ₹{totalAmount}
            </Text>
          </View>
        </View>

        {/* Selected Digits Preview */}
        {selectedNumbers.length > 0 && (
          <View style={styles.previewSection}>
            <Text style={styles.previewTitle}>Selected Digits Preview</Text>
            <View style={styles.previewGrid}>
              {selectedNumbers.sort((a, b) => a - b).map((number) => (
                <View key={number} style={styles.previewDigit}>
                  <Text style={styles.previewDigitText}>{number}</Text>
                  <Text style={styles.previewPointsText}>{points || "0"}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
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
          <TouchableOpacity 
            style={styles.clearButton} 
            onPress={() => {
              setPoints("");
              setSelectedNumbers([]);
            }}
          >
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.submitButton, 
              (!points || selectedNumbers.length === 0) && styles.submitButtonDisabled
            ]} 
            onPress={handleSubmit}
            disabled={!points || selectedNumbers.length === 0}
          >
            <Text style={styles.submitText}>
              SUBMIT ({selectedNumbers.length} digits)
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SingleDigitBulkScreen;