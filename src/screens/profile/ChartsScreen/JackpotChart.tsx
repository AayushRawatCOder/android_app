import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import { styles } from './Otherchart.style';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import ChartIcon from '../../../assets/icons/line - chart 15.png';
import backarrow from '../../../assets/icons/backarrow.png'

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
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>JECKPOT CHART</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.tabContainer}>
          <TouchableOpacity style={styles.tabButton}>
            <Text style={styles.tabText}>All Jackpot Chart</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.listContainer}>
          <FlatList
            data={jackpotData}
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

export default JackpotChart;