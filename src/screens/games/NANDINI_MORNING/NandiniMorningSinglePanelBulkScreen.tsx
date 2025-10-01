// SingleDigitScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './SingleDigitScreen.styles';

interface Bid {
  digit: string;
  points: string;
  gameType: string;
}

const SingleDigitScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const [gameType, setGameType] = useState('OPEN');
  const [points, setPoints] = useState('10');
  const [selectedDigits, setSelectedDigits] = useState<string[]>([]);
  const [bids, setBids] = useState<Bid[]>([
    { digit: '124', points: '10', gameType: 'Open' },
    { digit: '160', points: '10', gameType: 'Open' },
    { digit: '179', points: '10', gameType: 'Open' },
    { digit: '250', points: '10', gameType: 'Open' },
    { digit: '269', points: '10', gameType: 'Open' },
    { digit: '278', points: '10', gameType: 'Open' },
    { digit: '340', points: '10', gameType: 'Open' },
    { digit: '359', points: '10', gameType: 'Open' },
    { digit: '368', points: '10', gameType: 'Open' },
  ]);

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  const toggleDigit = (digit: string) => {
    if (selectedDigits.includes(digit)) {
      setSelectedDigits(selectedDigits.filter((d) => d !== digit));
    } else {
      setSelectedDigits([...selectedDigits, digit]);
    }
  };

  const deleteBid = (index: number) => {
    setBids(bids.filter((_, i) => i !== index));
  };

  const calculateTotals = () => {
    const totalBids = bids.length;
    const totalPoints = bids.reduce((sum, bid) => sum + parseInt(bid.points || '0'), 0);
    return { totalBids, totalPoints };
  };

  const { totalBids, totalPoints } = calculateTotals();

  const handleSubmit = () => {
    console.log('Submit bids:', bids);
    // Handle submission logic
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>NANDINI MORNING - SINGLE PATTI</Text>
          <View style={styles.timeContainer}>
            <Text style={styles.timeIcon}>🕐</Text>
            <Text style={styles.timeText}>100</Text>
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Game Type and Points Selection */}
          <View style={styles.selectionContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Game Type</Text>
              <View style={styles.pickerContainer}>
                <Text style={styles.pickerText}>{gameType}</Text>
                <Text style={styles.dropdownIcon}>▼</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Points</Text>
              <TextInput
                style={styles.pointsInput}
                value={points}
                onChangeText={setPoints}
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Digit Selection Grid */}
          <View style={styles.digitGrid}>
            {digits.map((digit) => (
              <TouchableOpacity
                key={digit}
                style={[
                  styles.digitButton,
                  selectedDigits.includes(digit) && styles.digitButtonSelected,
                ]}
                onPress={() => toggleDigit(digit)}
              >
                <Text
                  style={[
                    styles.digitText,
                    selectedDigits.includes(digit) && styles.digitTextSelected,
                  ]}
                >
                  {digit}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Bids Table */}
          <View style={styles.tableContainer}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableHeaderText, { flex: 1 }]}>Digit</Text>
              <Text style={[styles.tableHeaderText, { flex: 1 }]}>Points</Text>
              <Text style={[styles.tableHeaderText, { flex: 1.2 }]}>Game Type</Text>
              <View style={{ width: 40 }} />
            </View>

            {bids.map((bid, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 1 }]}>{bid.digit}</Text>
                <Text style={[styles.tableCell, { flex: 1 }]}>{bid.points}</Text>
                <View style={[styles.tableCellContainer, { flex: 1.2 }]}>
                  <View style={styles.gameTypeBadge}>
                    <Text style={styles.gameTypeBadgeText}>{bid.gameType}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteBid(index)}
                >
                  <Text style={styles.deleteIcon}>🗑️</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerStats}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{totalBids}</Text>
              <Text style={styles.statLabel}>Bids</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{totalPoints}</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>SUBMIT</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SingleDigitScreen;