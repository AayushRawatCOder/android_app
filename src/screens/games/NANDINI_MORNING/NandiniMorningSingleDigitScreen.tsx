// NandiniMorningSingleDigitScreen.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Modal, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './NandiniMorningSingleDigitScreen.styles';
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

const NandiniMorningSingleDigitScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { time } = route.params || {};

  const [gameType, setGameType] = useState('OPEN');
  const [showGameTypeModal, setShowGameTypeModal] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [bids, setBids] = useState([
    { id: 1, digit: '', points: '' },
    { id: 2, digit: '', points: '' },
    { id: 3, digit: '', points: '' },
    { id: 4, digit: '', points: '' },
    { id: 5, digit: '', points: '' },
    { id: 6, digit: '', points: '' },
    { id: 7, digit: '', points: '' },
    { id: 8, digit: '', points: '' },
  ]);

  const [summaryData, setSummaryData] = useState([
    { digit: '1', points: 10, gameType: 'Open' },
    { digit: '2', points: 25, gameType: 'Open' },
    { digit: '3', points: 15, gameType: 'Open' },
  ]);

  const gameTypes = [
    { label: 'NANDINI MORNING OPEN', value: 'OPEN', color: '#4CAF50' },
    { label: 'NANDINI MORNING CLOSE', value: 'CLOSE', color: '#FFC107' },
  ];

  const updateBid = (id: number, field: 'digit' | 'points', value: string) => {
    setBids(bids.map(bid => 
      bid.id === id ? { ...bid, [field]: value } : bid
    ));
  };

  const calculateTotals = () => {
    const totalBids = bids.filter(b => b.digit && b.points).length;
    const totalPoints = bids.reduce((sum, b) => sum + (parseInt(b.points) || 0), 0);
    return { totalBids, totalPoints };
  };

  const { totalBids, totalPoints } = calculateTotals();
  const walletBalance = 100;
  const balanceAfterDeduction = walletBalance - totalPoints;

  const handleSubmit = () => {
    setShowSummaryModal(true);
  };

  const deleteSummaryItem = (index: number) => {
    setSummaryData(summaryData.filter((_, i) => i !== index));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.container}>
        {/* Header */}
                          <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>NANDNI MORNING - SINGLE DIGIT</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

        {/* Game Type Selector */}
        <View style={styles.gameTypeContainer}>
          <Text style={styles.label}>Select Game Type</Text>
          <TouchableOpacity 
            style={styles.gameTypeButton}
            onPress={() => setShowGameTypeModal(true)}
          >
            <Text style={styles.gameTypeText}>{gameType}</Text>
            <Text style={styles.settingsIcon}>^</Text>
          </TouchableOpacity>
        </View>

        {/* Bids Grid */}
        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.bidsGrid}>
            {bids.map((bid) => (
              <View key={bid.id} style={styles.bidRow}>
                <View style={styles.bidNumber}>
                  <Text style={styles.bidNumberText}>{bid.id}</Text>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Points"
                  placeholderTextColor="#999"
                  value={bid.digit}
                  onChangeText={(value) => updateBid(bid.id, 'digit', value)}
                  keyboardType="numeric"
                  maxLength={1}
                />
                <View style={styles.bidNumber}>
                  <Text style={styles.bidNumberText}>{bid.id + bids.length}</Text>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Points"
                  placeholderTextColor="#999"
                  value={bid.points}
                  onChangeText={(value) => updateBid(bid.id, 'points', value)}
                  keyboardType="numeric"
                />
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Bids</Text>
              <Text style={styles.statValue}>{totalBids}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Points</Text>
              <Text style={styles.statValue}>{totalPoints}</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={[styles.submitButton, totalPoints === 0 && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={totalPoints === 0}
          >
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

        {/* Summary Modal */}
        <Modal
          visible={showSummaryModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowSummaryModal(false)}
        >
          <View style={styles.summaryModalOverlay}>
            <View style={styles.summaryModalContent}>
              <View style={styles.summaryHeader}>
                <Text style={styles.summaryTitle}>NANDINI MORNING - Single Digit</Text>
                <Text style={styles.summaryDate}>01/07/2025</Text>
                <TouchableOpacity 
                  style={styles.summaryCloseButton}
                  onPress={() => setShowSummaryModal(false)}
                >
                  <Text style={styles.summaryClose}>✕</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.summaryTableHeader}>
                <Text style={[styles.summaryHeaderText, { flex: 1 }]}>Digit</Text>
                <Text style={[styles.summaryHeaderText, { flex: 1 }]}>Points</Text>
                <Text style={[styles.summaryHeaderText, { flex: 1.5 }]}>Game Type</Text>
                <View style={{ width: 40 }} />
              </View>

              <ScrollView style={styles.summaryList}>
                {summaryData.map((item, index) => (
                  <View key={index} style={styles.summaryRow}>
                    <Text style={[styles.summaryCell, { flex: 1 }]}>{item.digit}</Text>
                    <Text style={[styles.summaryCell, { flex: 1 }]}>{item.points}</Text>
                    <View style={[styles.summaryCell, { flex: 1.5 }]}>
                      <View style={styles.gameTypePill}>
                        <Text style={styles.gameTypePillText}>{item.gameType}</Text>
                      </View>
                    </View>
                    <TouchableOpacity 
                      style={styles.deleteButton}
                      onPress={() => deleteSummaryItem(index)}
                    >
                      <Text style={styles.deleteIcon}>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.summaryFooter}>
                <View style={styles.summaryTotals}>
                  <View style={styles.summaryTotalRow}>
                    <Text style={styles.summaryLabel}>Total Bids</Text>
                    <Text style={styles.summaryValue}>{summaryData.length}</Text>
                  </View>
                  <View style={styles.summaryTotalRow}>
                    <Text style={styles.summaryLabel}>Total Points</Text>
                    <Text style={styles.summaryValue}>
                      {summaryData.reduce((sum, item) => sum + item.points, 0)}
                    </Text>
                  </View>
                  <View style={styles.summaryTotalRow}>
                    <Text style={styles.summaryLabel}>Wallet Balance Before Deduction</Text>
                    <Text style={styles.summaryValue}>₹ {walletBalance}</Text>
                  </View>
                  <View style={styles.summaryTotalRow}>
                    <Text style={styles.summaryLabel}>Wallet Balance After Deduction</Text>
                    <Text style={[styles.summaryValue, styles.balanceAfter]}>₹ {balanceAfterDeduction}</Text>
                  </View>
                  <Text style={styles.note}>Note: Bid once placed will not be cancelled</Text>
                </View>
                <View style={styles.summaryActions}>
                  <TouchableOpacity 
                    style={styles.cancelButton}
                    onPress={() => setShowSummaryModal(false)}
                  >
                    <Text style={styles.cancelButtonText}>CANCEL</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.finalSubmitButton}>
                    <Text style={styles.finalSubmitButtonText}>SUBMIT</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default NandiniMorningSingleDigitScreen;