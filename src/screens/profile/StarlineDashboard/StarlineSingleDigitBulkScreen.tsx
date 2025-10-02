// src/screens/profile/StarlineSingleDigitBulkScreen/StarlineSingleDigitBulkScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { styles } from './StarlineSingleDigitBulkScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

interface RouteParams {
  time: string;
  game?: any;
}

const StarlineSingleDigitBulkScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const route = useRoute();
  const { time, game } = route.params as RouteParams;

  const [points, setPoints] = useState('');
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState('Points');

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]; // Arranged as shown in design

  const toggleNumber = (number: number) => {
    setSelectedNumbers(prev =>
      prev.includes(number)
        ? prev.filter(n => n !== number)
        : [...prev, number],
    );
  };

  const handleSubmit = () => {
    // Handle submit logic
    console.log('Submitting bulk:', {
      time,
      points,
      selectedNumbers,
      totalAmount: parseInt(points) * selectedNumbers.length,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
                       <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>SINGLE DIGIT BULK</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Points Input Section */}
        <View style={styles.pointsSection}>
          <TextInput
            style={styles.pointsInput}
            placeholder="Enter Points"
            placeholderTextColor="#999"
            value={points}
            onChangeText={text => setPoints(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
          />
        </View>

        {/* Number Grid */}
        <View style={styles.numberGrid}>
          {numbers.map((number, index) => (
            <TouchableOpacity
              key={number}
              style={[
                styles.numberButton,
                selectedNumbers.includes(number) && styles.selectedNumber,
              ]}
              onPress={() => toggleNumber(number)}
            >
              <Text
                style={[
                  styles.numberText,
                  selectedNumbers.includes(number) && styles.selectedNumberText,
                ]}
              >
                {number}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'Bids' && styles.activeTab]}
            onPress={() => setActiveTab('Bids')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'Bids' && styles.activeTabText,
              ]}
            >
              Bids
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'Points' && styles.activeTab]}
            onPress={() => setActiveTab('Points')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'Points' && styles.activeTabText,
              ]}
            >
              Points
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default StarlineSingleDigitBulkScreen;
