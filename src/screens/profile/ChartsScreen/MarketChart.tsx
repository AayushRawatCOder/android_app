import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import { styles } from './Otherchart.style';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import ChartIcon from '../../../assets/icons/line - chart 15.png';
import backarrow from '../../../assets/icons/backarrow.png';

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
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>MARKET CHART</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.tabContainer}>
          <View style={styles.tabButtonsRow}>
            <TouchableOpacity
              style={[styles.tabButtonHalf, activeTab === 'jodi' && styles.activeTabButton]}
              onPress={() => setActiveTab('jodi')}
            >
              <Text style={[styles.tabText, activeTab === 'jodi' && styles.activeTabText]}>Jodi Chart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButtonHalf, activeTab === 'panel' && styles.activeTabButton]}
              onPress={() => setActiveTab('panel')}
            >
              <Text style={[styles.tabText, activeTab === 'panel' && styles.activeTabText]}>Panel Chart</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.listContainer}>
          <FlatList
            data={marketData}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.listItem}>
                <View style={styles.iconContainer}>
                  <View style={styles.chartIcon}>
                    <Image source={ChartIcon} style={{ width: 24, height: 24, tintColor: '#fff' }} />
                  </View>
                </View>
                <Text style={styles.listText}>{item}</Text>
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MarketChart;