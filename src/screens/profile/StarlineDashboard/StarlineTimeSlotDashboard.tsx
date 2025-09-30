// StarlineTimeSlotDashboard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './StarlineTimeSlotDashboard.styles.ts';
import { SafeAreaView } from 'react-native-safe-area-context';

// Placeholder for an Icon Component (If using react-native-vector-icons, this would be different)
const CardIcon = ({ title }: { title: string }) => {
  // NOTE: In a real app, you would use a proper Icon Library (e.g., react-native-vector-icons)
  // to display the visual icons shown in the image based on the title.
  // We'll use a simple colored circle and a symbol placeholder for demonstration.
  let iconSymbol = '●'; // Default for digits
  if (title.includes('Pana')) iconSymbol = '♠'; // Pana/Card icon placeholder
  if (title.includes('Motor')) iconSymbol = '⚙'; // Motor/Camera placeholder
  if (title.includes('Odd Even')) iconSymbol = '⚽'; // Odd Even placeholder

  return (
    <View style={styles.cardIconContainer}>
      <Text style={styles.cardIconText}>{iconSymbol}</Text>
    </View>
  );
};


const StarlineTimeSlotDashboard = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  // Ensure the time is formatted to match the image, e.g., "11:00 AM"
  const { time } = route.params; 

  // Updated options to exactly match the image, including an icon placeholder
  const options = [
    { id: 1, title: 'Single Digit', screen: 'StarlineSingleDigitScreen', icon: 'DigitIcon' },
    { id: 2, title: 'Single Digit Bulk', screen: 'StarlineSingleDigitBulkScreen', icon: 'DigitBulkIcon' },
    { id: 3, title: 'Single Pana', screen: 'StarlineSinglePanaScreen', icon: 'PanaIcon' },
    { id: 4, title: 'Single Pana Bulk', screen: 'StarlineSinglePanaBulkScreen', icon: 'PanaBulkIcon' },
    { id: 5, title: 'Double Pana', screen: 'StarlineDoublePanaScreen', icon: 'DoublePanaIcon' },
    { id: 6, title: 'Double Pana Bulk', screen: 'StarlineDoublePanaBulkScreen', icon: 'DoublePanaBulkIcon' },
    { id: 7, title: 'Triple Pana', screen: 'StarlineTriplePanaScreen', icon: 'TriplePanaIcon' },
    { id: 8, title: 'Triple Pana Bulk', screen: 'StarlineTriplePanaBulkScreen', icon: 'TriplePanaBulkIcon' },
    { id: 9, title: 'SP Motor', screen: 'StarlineSPMotorScreen', icon: 'SPMotorIcon' },
    { id: 10, title: 'DP Motor', screen: 'StarlineDPMotorScreen', icon: 'DPMotorIcon' },
    { id: 11, title: 'Odd Even', screen: 'StarlineOddEvenScreen', icon: 'OddEvenIcon' },
    { id: 12, title: 'SP DP TP', screen: 'StarlineSPDPTPScreen', icon: 'SPDPTPIcon' },
    { id: 13, title: 'Two Digit Panel', screen: 'StarlineTwoDigitPanelScreen', icon: 'TwoDigitPanelIcon' },
    { id: 14, title: 'Panel Group', screen: 'StarlinePanelGroupScreen', icon: 'PanelGroupIcon' },
    { id: 15, title: 'Mirror Digit', screen: 'StarlineMirrorDigitScreen', icon: 'MirrorDigitIcon' },
  ];

  // The Header title should match the format in the image, e.g., "11:00 AM DASHBOARD"
  const formattedTimeTitle = `${time.toUpperCase()} DASHBOARD`;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header (Red background) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        {/* Updated Title to match image format */}
        <Text style={styles.headerTitle}>{formattedTimeTitle}</Text>
        {/* Placeholder removed, as the image header only has back button and title */}
      </View>

      {/* Options Grid */}
      <ScrollView 
        // scrollContainer style removed, applied padding directly to contentContainerStyle
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              // All cards are white with a slight shadow in the image
              style={styles.card} 
              onPress={() => navigation.navigate(opt.screen, { time })}
            >
              <CardIcon title={opt.title} />
              <Text style={styles.cardText}>{opt.title}</Text>
            </TouchableOpacity>
          ))}
          {/* Add an empty card for the last row to maintain the 2-column grid layout if needed */}
          {options.length % 2 !== 0 && <View style={styles.cardPlaceholder} />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StarlineTimeSlotDashboard;