// // DigitOneDashboard.tsx
// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { styles } from "./DigitOneDashboard.styles";
// import { NavigationProps } from "../../../types";
// import { SafeAreaView } from "react-native-safe-area-context";

// const timeSlots = ["All", "10-11 AM", "11-12 PM", "12-01 PM", "01-02 PM"];

// const gamesData = [
//   {
//     time: "10:10 AM",
//     status: "Closed For Today",
//     bidTime: "10:05 AM",
//     number: "8",
//     slot: "10-11 AM",
//   },
//   {
//     time: "10:20 AM",
//     status: "Running For Open",
//     bidTime: "10:15 AM",
//     number: "-",
//     slot: "10-11 AM",
//   },
//   {
//     time: "10:30 AM",
//     status: "Running For Open",
//     bidTime: "10:25 AM",
//     number: "-",
//     slot: "10-11 AM",
//   },
//   {
//     time: "11:10 AM",
//     status: "Running For Open",
//     bidTime: "11:05 AM",
//     number: "-",
//     slot: "11-12 PM",
//   },
//   {
//     time: "12:20 PM",
//     status: "Running For Open",
//     bidTime: "12:15 PM",
//     number: "-",
//     slot: "12-01 PM",
//   },
// ];

// const DigitOneDashboard: React.FC<NavigationProps> = ({ navigation }) => {
//   const [activeSlot, setActiveSlot] = useState("All");

//   const filteredGames =
//     activeSlot === "All"
//       ? gamesData
//       : gamesData.filter((game) => game.slot === activeSlot);

//   const handleGamePress = (game: any) => {
//     navigation.navigate("TimeSlotDashboard", { time: game.time, game });
//   };

//   const handlePlayPress = (game: any) => {
//     // Handle play button specific logic here
//     console.log("Play pressed for:", game.time);
//     // You can navigate to a different screen or open a modal
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backIcon}>←</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>DIGIT ONE DASHBOARD</Text>
//         <Text style={styles.balance}>₹100</Text>
//       </View>

//       {/* Time Slot Tabs */}
//       <View style={styles.tabs}>
//         {timeSlots.map((slot) => (
//           <TouchableOpacity
//             key={slot}
//             style={[
//               styles.tab,
//               activeSlot === slot && styles.activeTab,
//             ]}
//             onPress={() => setActiveSlot(slot)}
//           >
//             <Text
//               style={[
//                 styles.tabText,
//                 activeSlot === slot && styles.activeTabText,
//               ]}
//             >
//               {slot}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Games List */}
//       <ScrollView style={styles.content}>
//         {filteredGames.map((game, index) => (
//           <TouchableOpacity
//             key={index}
//             style={styles.gameCard}
//             onPress={() => handleGamePress(game)}
//           >
//             <View style={styles.rowLeft}>
//               <Text style={styles.timeText}>{game.time}</Text>
//               <Text
//                 style={[
//                   styles.statusText,
//                   game.status.includes("Closed")
//                     ? styles.closedStatus
//                     : styles.runningStatus,
//                 ]}
//               >
//                 {game.status === "Closed" ? "Close For Today" : "Running For Open"}
//               </Text>
//             </View>
//             <View style={styles.rowRight}>
//               <Text style={styles.lastBid}>Bid Last Time: {game.bidTime}</Text>
//               <TouchableOpacity
//                 style={styles.playBtn}
//                 onPress={() => handlePlayPress(game)}
//               >
//                 <Text style={styles.playText}>▶ Play</Text>
//               </TouchableOpacity>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default DigitOneDashboard;

// DigitOneDashboard.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './DigitOneDashboard.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

const timeSlots = ['All', '10-11 AM', '11-12 PM', '12-01 PM', '01-02 PM'];

const gamesData = [
  {
    time: '10:10 AM',
    status: 'Close For Today',
    bidTime: '10:05 AM',
    number: '8',
    slot: '10-11 AM',
  },
  {
    time: '10:20 AM',
    status: 'Running For Open',
    bidTime: '10:15 AM',
    number: '-',
    slot: '10-11 AM',
  },
  {
    time: '10:30 AM',
    status: 'Running For Open',
    bidTime: '10:25 AM',
    number: '-',
    slot: '10-11 AM',
  },
  {
    time: '10:40 AM',
    status: 'Running For Open',
    bidTime: '10:35 AM',
    number: '-',
    slot: '10-11 AM',
  },
  {
    time: '10:50 AM',
    status: 'Running For Open',
    bidTime: '10:45 PM',
    number: '-',
    slot: '10-11 AM',
  },
  {
    time: '11:00 PM',
    status: 'Running For Open',
    bidTime: '10:55 PM',
    number: '-',
    slot: '11-12 PM',
  },
];

const DigitOneDashboard: React.FC<NavigationProps> = ({ navigation }) => {
  const [activeSlot, setActiveSlot] = useState('All');

  const filteredGames =
    activeSlot === 'All'
      ? gamesData
      : gamesData.filter(game => game.slot === activeSlot);

  const handleGamePress = (game: any) => {
    navigation.navigate('TimeSlotDashboard', { time: game.time, game });
  };

  const handlePlayPress = (game: any) => {
    // Handle play button specific logic here
    console.log('Play pressed for:', game.time);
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
        <View style={styles.balanceContainer}>
          <Text style={styles.balance}>₹100</Text>
        </View>
      </View>

      {/* Trusted Platform Banner */}
      <View style={styles.bannerContainer}>
        <Text style={styles.bannerText}>
          Saat777 ™ India's Trusted Matka Platform Trusted by Mil
        </Text>
      </View>

      {/* Single Digit Header */}
      {/* <View style={styles.singleDigitContainer}>
        <Text style={styles.singleDigitText}>Single Digit</Text>
        <Text style={styles.digitNumber}>10</Text>
      </View> */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.headerText}>Single Digit</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.CardnumberText}>10</Text>
        </View>
      </View>

      {/* Time Slot Tabs */}
      <View style={styles.tabs}>
        {timeSlots.map(slot => (
          <TouchableOpacity
            key={slot}
            style={[styles.tab, activeSlot === slot && styles.activeTab]}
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
          <View key={index} style={styles.gameCard}>
            <View style={styles.gameRow}>
              <View style={styles.timeSection}>
                <View style={styles.clockIcon}>
                  <Text style={styles.clockText}>🕐</Text>
                </View>
                <Text style={styles.timeText}>{game.time}</Text>
              </View>

              <View style={styles.numberSection}>
                <View style={styles.numberCircle}>
                  <Text style={styles.numberText}>{game.number}</Text>
                </View>
              </View>

              <View style={styles.playSection}>
                <TouchableOpacity
                  style={styles.playBtn}
                  // onPress={() => handlePlayPress(game)}
                  onPress={() => handleGamePress(game)}
                >
                  <Text style={styles.playText}>▶ Play</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.statusRow}>
              <Text
                style={[
                  styles.statusText,
                  game.status.includes('Close')
                    ? styles.closedStatus
                    : styles.runningStatus,
                ]}
              >
                {game.status}
              </Text>
              <Text style={styles.lastBid}>Bid Last Time: {game.bidTime}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default DigitOneDashboard;
