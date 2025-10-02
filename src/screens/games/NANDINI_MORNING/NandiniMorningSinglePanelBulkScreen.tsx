// NandiniMorningSinglePanelBulkScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './NandiniMorningSinglePanelBulkScreen.styles';

interface Bid {
  digit: string;
  points: string;
  gameType: string;
}

const NandiniMorningSinglePanelBulkScreen = () => {
  // const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const [userBalance] = useState('100');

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
  const [showGameTypeModal, setShowGameTypeModal] = useState(false);

  const gameTypes = [
    { label: 'NANDINI MORNING OPEN', value: 'OPEN', color: '#4CAF50' },
    { label: 'NANDINI MORNING CLOSE', value: 'CLOSE', color: '#FFC107' },
  ];

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  const toggleDigit = (digit: string) => {
    if (selectedDigits.includes(digit)) {
      setSelectedDigits(selectedDigits.filter(d => d !== digit));
    } else {
      setSelectedDigits([...selectedDigits, digit]);
    }
  };

  const deleteBid = (index: number) => {
    setBids(bids.filter((_, i) => i !== index));
  };

  const calculateTotals = () => {
    const totalBids = bids.length;
    const totalPoints = bids.reduce(
      (sum, bid) => sum + parseInt(bid.points || '0'),
      0,
    );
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
          <Text style={styles.headerTitle}>NANDINI MORNING - SINGLE PANA BULK</Text>
          <View style={styles.wallet}>
            <Icon name="account-balance-wallet" size={16} color="#fff" />
            <Text style={styles.walletText}>₹ {userBalance}</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Game Type and Points Selection */}
          <View style={styles.selectionContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Game Type</Text>
              <TouchableOpacity 
                style={styles.pickerContainer}
                onPress={() => setShowGameTypeModal(true)}
              >
                <Text style={styles.pickerText}>{gameType}</Text>
                <Text style={styles.dropdownIcon}>▼</Text>
              </TouchableOpacity>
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
            {digits.map(digit => (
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
              <Text style={[styles.tableHeaderText, { flex: 1.2 }]}>
                Game Type
              </Text>
              <View style={{ width: 40 }} />
            </View>

            {bids.map((bid, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 1 }]}>{bid.digit}</Text>
                <Text style={[styles.tableCell, { flex: 1 }]}>
                  {bid.points}
                </Text>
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

        {/* Game Type Modal */}
        <Modal
          visible={showGameTypeModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowGameTypeModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Game Type</Text>
                <TouchableOpacity onPress={() => setShowGameTypeModal(false)}>
                  <Text style={styles.modalClose}>✕</Text>
                </TouchableOpacity>
              </View>
              {gameTypes.map((type) => (
                <TouchableOpacity
                  key={type.value}
                  style={[styles.gameTypeOption, { backgroundColor: type.color + '20' }]}
                  onPress={() => {
                    setGameType(type.value);
                    setShowGameTypeModal(false);
                  }}
                >
                  <View style={styles.gameTypeIcon}>
                    <Text style={styles.gameTypeIconText}>🎲</Text>
                  </View>
                  <Text style={styles.gameTypeOptionText}>{type.label}</Text>
                  <View style={[styles.gameTypeBadge, { backgroundColor: type.color }]}>
                    <Text style={styles.gameTypeBadgeText}>{type.value === 'OPEN' ? '🔓' : '🔒'}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default NandiniMorningSinglePanelBulkScreen;