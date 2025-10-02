// NandiniMorningDashboard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './NandiniMorningDashboard.styles.ts';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';

const NandiniMorningDashboard = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  // const options = [
  //   { id: 1, title: 'Single Digit', screen: 'NandiniMorningSingleDigitScreen' },
  //   { id: 2, title: 'Digit Type Bulk', screen: 'NandiniMorningSingleDigitBulkScreen' },
  //   { id: 3, title: 'Jodi Digit', screen: 'NandiniMorningScreenJodiScreen' },
  //   { id: 4, title: 'Jodi Bulk', screen: 'NandiniMorningJodiBulkScreen' },
  //   { id: 5, title: 'Group Jodi', screen: 'NandiniMorningGroupJodiScreen' },
  //   { id: 6, title: 'Digit Based Jodi', screen: 'DigitBasedJodiScreen' },
  //   { id: 7, title: 'SP', screen: 'SPScreen' },
  //   { id: 8, title: 'SP Motor', screen: 'SPMotorScreen' },
  //   { id: 9, title: 'DP', screen: 'DPScreen' },
  //   { id: 10, title: 'DP Motor', screen: 'DPMotorScreen' },
  //   { id: 11, title: 'TP', screen: 'TPScreen' },
  //   { id: 12, title: 'TP Motor', screen: 'TPMotorScreen' },
  //   { id: 13, title: 'Half Red Jodi', screen: 'HalfRedJodiScreen' },
  //   { id: 14, title: 'Triple Panna Bulk', screen: 'TriplePannaBulkScreen' },
  //   { id: 15, title: 'Full Red Jodi', screen: 'FullRedJodiScreen' },
  //   { id: 16, title: 'Half Sangam', screen: 'HalfSangamScreen' },
  //   { id: 17, title: 'Odd / Even', screen: 'OddEvenScreen' },
  //   { id: 18, title: 'Full Sangam', screen: 'FullSangamScreen' },
  //   { id: 19, title: 'Choice Panna', screen: 'ChoicePannaScreen' },
  //   { id: 20, title: 'Triple Panna Motor', screen: 'TriplePannaMotorScreen' },
  //   { id: 21, title: 'CP Motor', screen: 'CPMotorScreen' },
  //   { id: 22, title: 'Cycle Panna', screen: 'CyclePannaScreen' },
  //   { id: 23, title: 'How to play 8', screen: 'HowToPlay8Screen' },
  //   { id: 24, title: 'Panna Group', screen: 'PannaGroupScreen' },
  // ];
const options = [
    // 1st Row
    { id: 1, title: 'Single Digit', screen: 'NandiniMorningSingleDigitScreen' },
    { id: 2, title: 'Single Digit Bulk', screen: 'NandiniMorningSingleDigitBulkScreen' }, // Renamed from 'Digit Type Bulk'
    // 2nd Row
    { id: 3, title: 'Jodi Digit', screen: 'NandiniMorningScreenJodiScreen' },
    { id: 4, title: 'Jodi Digit Bulk', screen: 'NandiniMorningJodiBulkScreen' }, // Renamed from 'Jodi Bulk'
    // 3rd Row
    { id: 25, title: 'Single Pana', screen: 'NandiniMorningSinglePanaScreen' }, // New (Corresponds to Single Panna/SP)
    { id: 26, title: 'Single Panel Bulk', screen: 'NandiniMorningSinglePanelBulkScreen' }, // New (Corresponds to Single Panna Bulk/SP Bulk)
    // 4th Row
    { id: 27, title: 'Double Panna', screen: 'NandiniMorningDoublePannaScreen' }, // New (Corresponds to DP)
    { id: 28, title: 'Double Panna Bulk', screen: 'NandiniMorningDoublePannaBulkScreen' }, // New (Corresponds to DP Bulk)
    // 5th Row
    { id: 29, title: 'Triple Panna', screen: 'NandiniMorningTriplePannaScreen' }, // New (Corresponds to TP)
    { id: 14, title: 'Triple Bulk', screen: 'NandiniMorningTriplePannaBulkScreen' },
    // 6th Row
    
    { id: 8, title: 'SP Motor', screen: 'NandiniMorningSPMotorScreen' }, // Assuming the image's right-side DP Motor is actually SP Motor for logical flow
    { id: 10, title: 'DP Motor', screen: 'NandiniMorningDPMotorScreen' },
    // 7th Row
    { id: 5, title: 'Group Jodi', screen: 'NandiniMorningGroupJodiScreen' },
    { id: 17, title: 'Odd Even', screen: 'NandiniMorningOddEvenScreen' },
    // 8th Row
    { id: 30, title: 'Choice Panna SP/DP', screen: 'NandiniMorningChoicePanaScreen' }, // New
    { id: 31, title: 'SP/DP/TP', screen: 'NandiniMorningSPDPTPTPScreen' }, // New (This might be the 'SP/DP/TP' option, though the image shows 'SP/DP/TP')
    // 9th Row
    { id: 32, title: 'OTC Digit', screen: 'NandiniMorningOTCDigitScreen' }, // New
    { id: 6, title: 'Digit Based Jodi', screen: 'NandiniMorningDigitBasedJodiScreen' },
    // 10th Row
    { id: 33, title: 'Two Digit Panel', screen: 'TwoDigitPanelScreen' }, // New
    { id: 24, title: 'Panel Group', screen: 'PannaGroupScreen' }, // Keeping existing screen name for 'Panna Group'
    // 11th Row
    { id: 13, title: 'Half Red Jodi', screen: 'HalfRedJodiScreen' },
    { id: 15, title: 'Full Red Jodi', screen: 'FullRedJodiScreen' },
    // 12th Row
    { id: 34, title: 'Mirror Digit', screen: 'MirrorDigitScreen' }, // New
    { id: 35, title: 'Half Sangam A', screen: 'HalfSangamAScreen' }, // New
    // 13th Row
    { id: 36, title: 'Half Sangam B', screen: 'HalfSangamBScreen' }, // New
    { id: 18, title: 'Full Sangam', screen: 'FullSangamScreen' },
];
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Image source={backarrow} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>NANDINI MORNINIG DASHBOARD</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gridContainer}>
            {options.map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={styles.optionCard}
                onPress={() => navigation.navigate(opt.screen)}
                activeOpacity={0.7}
              >
                <View style={styles.iconCircle}>
                  <View style={styles.innerCircle}>
                    <Text style={styles.iconText}>🎯</Text>
                  </View>
                </View>
                <Text style={styles.optionTitle}>{opt.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default NandiniMorningDashboard;