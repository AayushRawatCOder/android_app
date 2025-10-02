import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './NandiniMorningMirrorDigitScreen.styles.ts';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Bid {
  digit: string;
  points: string;
  gameType: string;
}

const NandiniMorningMirrorDigitScreen = () => {
  // const route = useRoute<any>();

  const navigation = useNavigation<any>();

  const [gameType, setGameType] = useState('CLOSE');
  const [currentDigit, setCurrentDigit] = useState('');
  const [currentPoints, setCurrentPoints] = useState('');
    const [userBalance] = useState('100');
  const [bids, setBids] = useState<Bid[]>([
    { digit: '112', points: '10', gameType: 'Close' },
    { digit: '556', points: '20', gameType: 'Close' },
    { digit: '223', points: '12', gameType: 'Close' },
  ]);
  const [showGameTypeModal, setShowGameTypeModal] = useState(false);

  const gameTypes = [
    { label: 'NANDINI MORNING OPEN', value: 'OPEN', color: '#4CAF50' },
    { label: 'NANDINI MORNING CLOSE', value: 'CLOSE', color: '#FFC107' },
  ];

  const addBid = () => {
    if (currentDigit && currentPoints) {
      const newBid: Bid = {
        digit: currentDigit,
        points: currentPoints,
        gameType: gameType === 'OPEN' ? 'Open' : 'Close',
      };
      setBids([...bids, newBid]);
      setCurrentDigit('');
      setCurrentPoints('');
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
          <Text style={styles.headerTitle}>NANDINI MORNING - MIRROR DIGIT</Text>
          {/* <View style={styles.timeContainer}>
            <Text style={styles.timeIcon}>🕐</Text>
            <Text style={styles.timeText}>100</Text>
          </View> */}
          <View style={styles.wallet}>
            <Icon name="account-balance-wallet" size={16} color="#fff" />
            <Text style={styles.walletText}>₹ {userBalance}</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Game Type Selector */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>Game Type</Text>
            <TouchableOpacity 
              style={styles.pickerContainer}
              onPress={() => setShowGameTypeModal(true)}
            >
              <Text style={styles.pickerText}>{gameType}</Text>
              <Text style={styles.dropdownIcon}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Digit and Points Input */}
          <View style={styles.inputRow}>
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Digit</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter Digit"
                placeholderTextColor="#CCC"
                value={currentDigit}
                onChangeText={setCurrentDigit}
                keyboardType="numeric"
                maxLength={3}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Points</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter Points"
                placeholderTextColor="#CCC"
                value={currentPoints}
                onChangeText={setCurrentPoints}
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Add More Button */}
          <View style={styles.addMoreContainer}>
            <TouchableOpacity style={styles.addMoreButton} onPress={addBid}>
              <Text style={styles.addMoreText}>ADD MORE</Text>
            </TouchableOpacity>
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
                  <View
                    style={[
                      styles.gameTypeBadge,
                      bid.gameType === 'Open'
                        ? styles.openBadge
                        : styles.closeBadge,
                    ]}
                  >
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

export default NandiniMorningMirrorDigitScreen;