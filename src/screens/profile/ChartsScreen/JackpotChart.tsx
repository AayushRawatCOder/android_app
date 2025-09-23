import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { styles } from './ChartsScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';

const jackpotData = [
  '10:30 AM', '11:30 AM', '12:30 PM', '01:30 PM',
  '02:30 PM', '03:30 PM', '04:30 PM', '05:30 PM',
  '06:30 PM', '07:30 PM',
];

const JackpotChart: React.FC<NavigationProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>JECKPOT CHART</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tabButton, styles.activeTab]}>
          <Text style={styles.tabText}>All Jackpot Chart</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={jackpotData}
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

export default JackpotChart;
