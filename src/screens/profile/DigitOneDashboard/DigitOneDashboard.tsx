// DigitOneDashboard.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./DigitOneDashboard.styles";
import { NavigationProps } from "../../../types";
import { SafeAreaView } from "react-native-safe-area-context";

const timeSlots = ["All", "10-11 AM", "11-12 PM", "12-01 PM", "01-02 PM"];

const gamesData = [
  {
    time: "10:10 AM",
    status: "Closed For Today",
    bidTime: "10:05 AM",
    number: "8",
    slot: "10-11 AM",
  },
  {
    time: "10:20 AM",
    status: "Running For Open",
    bidTime: "10:15 AM",
    number: "-",
    slot: "10-11 AM",
  },
  {
    time: "10:30 AM",
    status: "Running For Open",
    bidTime: "10:25 AM",
    number: "-",
    slot: "10-11 AM",
  },
  {
    time: "11:10 AM",
    status: "Running For Open",
    bidTime: "11:05 AM",
    number: "-",
    slot: "11-12 PM",
  },
  {
    time: "12:20 PM",
    status: "Running For Open",
    bidTime: "12:15 PM",
    number: "-",
    slot: "12-01 PM",
  },
];

const DigitOneDashboard: React.FC<NavigationProps> = ({ navigation }) => {
  const [activeSlot, setActiveSlot] = useState("All");

  const filteredGames =
    activeSlot === "All"
      ? gamesData
      : gamesData.filter((game) => game.slot === activeSlot);

  const handleGamePress = (game: any) => {
    navigation.navigate("TimeSlotDashboard", { time: game.time, game });
  };

  const handlePlayPress = (game: any) => {
    // Handle play button specific logic here
    console.log("Play pressed for:", game.time);
    // You can navigate to a different screen or open a modal
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>DIGIT ONE DASHBOARD</Text>
        <Text style={styles.balance}>₹100</Text>
      </View>

      {/* Time Slot Tabs */}
      <View style={styles.tabs}>
        {timeSlots.map((slot) => (
          <TouchableOpacity
            key={slot}
            style={[
              styles.tab,
              activeSlot === slot && styles.activeTab,
            ]}
            onPress={() => setActiveSlot(slot)}
          >
            <Text
              style={[
                styles.tabText,
                activeSlot === slot && styles.activeTabText,
              ]}
            >
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Games List */}
      <ScrollView style={styles.content}>
        {filteredGames.map((game, index) => (
          <TouchableOpacity
            key={index}
            style={styles.gameCard}
            onPress={() => handleGamePress(game)}
          >
            <View style={styles.rowLeft}>
              <Text style={styles.timeText}>{game.time}</Text>
              <Text
                style={[
                  styles.statusText,
                  game.status.includes("Closed") 
                    ? styles.closedStatus 
                    : styles.runningStatus,
                ]}
              >
                {game.status === "Closed" ? "Close For Today" : "Running For Open"}
              </Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.lastBid}>Bid Last Time: {game.bidTime}</Text>
              <TouchableOpacity 
                style={styles.playBtn}
                onPress={() => handlePlayPress(game)}
              >
                <Text style={styles.playText}>▶ Play</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default DigitOneDashboard;