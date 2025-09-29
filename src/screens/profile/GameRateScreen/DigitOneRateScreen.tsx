import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { styles } from './RateDetail.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png'
const DigitOneRateScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const digitRates = [{ name: 'Single Digit', value: '9.5' }];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>DIGIT ONE RATE</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {digitRates.map((item, index) => (
          <View key={index} style={styles.rateRow}>
            <Text style={styles.rateName}>{item.name}</Text>
            <Text style={styles.rateValue}>{item.value}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default DigitOneRateScreen;
