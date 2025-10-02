// src/screens/profile/StarlineOddEvenScreen/StarlineOddEvenScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { styles } from "./StarlineOddEvenScreen.styles.ts";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationProps } from "../../../types";
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

const StarlineOddEvenScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [points, setPoints] = useState("");
  const [selectedOption, setSelectedOption] = useState<"Odd" | "Even" | null>(null);
  const [activeTab, setActiveTab] = useState("Points");

  const handleOptionSelect = (option: "Odd" | "Even") => {
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    console.log("Submitting odd/even:", { points, selectedOption });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
                        <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>ODD EVEN</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Points Input */}
        <View style={styles.pointsSection}>
          <Text style={styles.sectionTitle}>Points</Text>
          <TextInput
            style={styles.pointsInput}
            placeholder="Enter Points"
            value={points}
            onChangeText={setPoints}
            keyboardType="numeric"
          />
        </View>

        {/* Odd/Even Selection */}
        <View style={styles.selectionSection}>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => handleOptionSelect("Odd")}
            >
              <View style={[
                styles.radioCircle,
                selectedOption === "Odd" && styles.radioSelected
              ]}>
                {selectedOption === "Odd" && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>Odd</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => handleOptionSelect("Even")}
            >
              <View style={[
                styles.radioCircle,
                selectedOption === "Even" && styles.radioSelected
              ]}>
                {selectedOption === "Even" && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>Even</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addMoreButton}>
            <Text style={styles.addMoreText}>ADD MORE</Text>
          </TouchableOpacity>
        </View>
      </View>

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

export default StarlineOddEvenScreen;