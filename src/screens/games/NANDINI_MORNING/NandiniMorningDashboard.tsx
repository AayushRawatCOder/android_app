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

  const options = [
    { id: 1, title: 'Single Digit', screen: 'NandiniMorningSingleDigitScreen' },
    { id: 2, title: 'Digit Type Bulk', screen: 'NandiniMorningSingleDigitBulkScreen' },
    { id: 3, title: 'Jodi Digit', screen: 'JodiDigitScreen' },
    { id: 4, title: 'Jodi Digit Bulk', screen: 'JodiDigitBulkScreen' },
    { id: 5, title: 'Group Jodi', screen: 'GroupJodiScreen' },
    { id: 6, title: 'Digit Based Jodi', screen: 'DigitBasedJodiScreen' },
    { id: 7, title: 'SP', screen: 'SPScreen' },
    { id: 8, title: 'SP Motor', screen: 'SPMotorScreen' },
    { id: 9, title: 'DP', screen: 'DPScreen' },
    { id: 10, title: 'DP Motor', screen: 'DPMotorScreen' },
    { id: 11, title: 'TP', screen: 'TPScreen' },
    { id: 12, title: 'TP Motor', screen: 'TPMotorScreen' },
    { id: 13, title: 'Half Red Jodi', screen: 'HalfRedJodiScreen' },
    { id: 14, title: 'Triple Panna Bulk', screen: 'TriplePannaBulkScreen' },
    { id: 15, title: 'Full Red Jodi', screen: 'FullRedJodiScreen' },
    { id: 16, title: 'Half Sangam', screen: 'HalfSangamScreen' },
    { id: 17, title: 'Odd / Even', screen: 'OddEvenScreen' },
    { id: 18, title: 'Full Sangam', screen: 'FullSangamScreen' },
    { id: 19, title: 'Choice Panna', screen: 'ChoicePannaScreen' },
    { id: 20, title: 'Triple Panna Motor', screen: 'TriplePannaMotorScreen' },
    { id: 21, title: 'CP Motor', screen: 'CPMotorScreen' },
    { id: 22, title: 'Cycle Panna', screen: 'CyclePannaScreen' },
    { id: 23, title: 'How to play 8', screen: 'HowToPlay8Screen' },
    { id: 24, title: 'Panna Group', screen: 'PannaGroupScreen' },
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