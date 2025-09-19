// src/screens/history/HistoryScreen/HistoryScreen.tsx
import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './HistoryScreen.styles';
import { NavigationProps } from '../../../types';

const HistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const historyItems = [
    { id: 1, type: 'Bet', game: 'KALYAN MORNING', amount: -100, status: 'Won', date: '2025-09-19' },
    { id: 2, type: 'Add Funds', amount: 1000, status: 'Success', date: '2025-09-19' },
    { id: 3, type: 'Bet', game: 'SHRIDEVI', amount: -50, status: 'Lost', date: '2025-09-18' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>History</Text>
      </View>
      <ScrollView style={styles.content}>
        {historyItems.map((item) => (
          <View key={item.id} style={styles.historyCard}>
            <Text style={styles.historyType}>{item.type}</Text>
            <Text style={styles.historyAmount}>₹{Math.abs(item.amount)}</Text>
            <Text style={styles.historyStatus}>{item.status}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HistoryScreen;