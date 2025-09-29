// src/screens/profile/GameRateScreen/MarketRateScreen.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { styles } from './RateDetail.styles.ts';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png'

const MarketRateScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const marketRates = [
    { name: 'Single Digit', value: '9.5' },
    { name: 'Jodi Digits', value: '95' },
    { name: 'Red Bracket', value: '95' },
    { name: 'Single Pana', value: '150' },
    { name: 'Double Pana', value: '300' },
    { name: 'Tripple Pana', value: '500' },
    { name: 'Half Sangam A', value: '1000' },
    { name: 'Half Sangam B', value: '1000' },
    { name: 'Full Sangam', value: '10000' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>MARKET RATE</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Table */}
      <ScrollView style={styles.content}>
        {marketRates.map((item, index) => (
          <View key={index} style={styles.rateRow}>
            <Text style={styles.rateName}>{item.name}</Text>
            <Text style={styles.rateValue}>{item.value}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MarketRateScreen;
