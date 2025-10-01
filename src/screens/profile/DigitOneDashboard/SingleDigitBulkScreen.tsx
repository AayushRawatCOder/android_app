// src/screens/profile/DigitOneSingleDigitBulkScreen/DigitOneSingleDigitBulkScreen.tsx
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { styles } from './SingleDigitBulkScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

interface RouteParams {
  time: string;
  game?: any;
}

const DigitOneSingleDigitBulkScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const route = useRoute();
  const { time, game } = route.params as RouteParams;

  const [points, setPoints] = useState('');
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'Bids' | 'Points'>('Points');

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  const toggleNumber = (number: number) => {
    setSelectedNumbers(prev =>
      prev.includes(number) ? prev.filter(n => n !== number) : [...prev, number]
    );
  };

  const totalAmount = useMemo(() => {
    const p = parseInt(points || '0', 10) || 0;
    return p * selectedNumbers.length;
  }, [points, selectedNumbers]);

  const handleSubmit = () => {
    console.log('Submitting bulk:', {
      time,
      points,
      selectedNumbers,
      totalAmount,
    });
  };

   const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{time} - SINGLE DIGIT BULK</Text>
        
        <View style={styles.balanceContainer}>
          <Image source={WalletIcon} style={styles.illusImage2} />
          <Text style={styles.balanceIcon}>₹</Text>
          <Text style={styles.balanceText}>100.0</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.pointsSection}>
          <TextInput
            style={styles.pointsInput}
            placeholder="Enter Points"
            placeholderTextColor="#999"
            value={points}
            onChangeText={text => setPoints(text.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, ''))}
            keyboardType="numeric"
          />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Selected</Text>
            <Text style={styles.totalValue}>{selectedNumbers.length}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{totalAmount}</Text>
          </View>
        </View>

        <View style={styles.numberGrid}>
          {numbers.map(number => (
            <TouchableOpacity
              key={`pad-${number}`}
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

        <TextInput
          style={styles.pointsInput}
          placeholder="Selected digits"
          placeholderTextColor="#999"
          value={[...selectedNumbers].sort((a, b) => a - b).join(',')}
          editable={false}
        />
      </ScrollView>

      <View style={styles.bottomSection}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'Bids' && styles.activeTab]}
            onPress={() => setActiveTab('Bids')}
          >
            <Text style={[styles.tabText, activeTab === 'Bids' && styles.activeTabText]}>
              Bids
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'Points' && styles.activeTab]}
            onPress={() => setActiveTab('Points')}
          >
            <Text style={[styles.tabText, activeTab === 'Points' && styles.activeTabText]}>
              Points
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DigitOneSingleDigitBulkScreen;