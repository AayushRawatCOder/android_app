import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { styles } from './ChartsScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';

const marketData = [
  'KRANTI MORNING',
  'KALYANI MORNING',
  'NANDINI MORNING',
  'SRIDEVI',
  'TIME BAZAR',
  'MADHUR DAY',
  'NANDINI DAY',
  'RAJDHANI DAY',
  'MILAN DAY',
  'KRANTI DAY',
];

const MarketChart: React.FC<NavigationProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'jodi' | 'panel'>('jodi');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>MARKET CHART</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'jodi' && styles.activeTab]}
          onPress={() => setActiveTab('jodi')}
        >
          <Text style={styles.tabText}>Jodi Chart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'panel' && styles.activeTab]}
          onPress={() => setActiveTab('panel')}
        >
          <Text style={styles.tabText}>Panel Chart</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={marketData}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.listIcon}>📊</Text>
            <Text style={styles.listText}>{item}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default MarketChart;
