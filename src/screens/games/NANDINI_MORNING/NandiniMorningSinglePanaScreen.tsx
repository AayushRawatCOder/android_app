import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { styles } from './NandiniMorningSinglePanaScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface DigitEntry {
  id: string;
  digit: string;
  points: string;
  gameType: string;
}

const NandiniMorningSinglePanaScreen = () => {
  const [digit, setDigit] = useState('');
  const [points, setPoints] = useState('');
  const [userBalance] = useState('100');
  const [entries, setEntries] = useState<DigitEntry[]>([
    { id: '1', digit: '10', points: '10', gameType: 'CLOSE' },
    { id: '2', digit: '12', points: '20', gameType: 'CLOSE' },
    { id: '3', digit: '78', points: '12', gameType: 'CLOSE' },
  ]);
  const [showGameTypeModal, setShowGameTypeModal] = useState(false);
  const [gameType, setGameType] = useState('CLOSE');

  const gameTypes = [
    { label: 'NANDINI MORNING OPEN', value: 'OPEN', color: '#4CAF50' },
    { label: 'NANDINI MORNING CLOSE', value: 'CLOSE', color: '#FFC107' },
  ];

  const totalBids = entries.length;
  const totalPoints = entries.reduce(
    (sum, entry) => sum + parseInt(entry.points || '0'),
    0,
  );

  const handleAddMore = () => {
    if (digit.trim() && points.trim()) {
      const newEntry: DigitEntry = {
        id: Date.now().toString(),
        digit: digit,
        points: points,
        gameType: gameType,
      };
      setEntries([...entries, newEntry]);
      setDigit('');
      setPoints('');
    }
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const handleSubmit = () => {
    console.log('Submitting entries:', entries);
    // Add your submit logic here
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>NANDINI MORNING - SINGLE PANA</Text>
          <View style={styles.wallet}>
            <Icon name="account-balance-wallet" size={16} color="#fff" />
            <Text style={styles.walletText}>₹ {userBalance}</Text>
          </View>
        </View>

        {/* Input Section */}
        <View style={styles.inputSection}>
          {/* Game Type Selector */}
          <TouchableOpacity
            style={styles.gameTypeSelector}
            onPress={() => setShowGameTypeModal(true)}
          >
            <Text style={styles.gameTypeSelectorText}>
              Game Type: {gameType}
            </Text>
            <Icon name="arrow-drop-down" size={20} color="#666" />
          </TouchableOpacity>
          <View style={styles.inputRow}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Digit</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Digit"
                placeholderTextColor="#999"
                value={digit}
                onChangeText={setDigit}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Points</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Points"
                placeholderTextColor="#999"
                value={points}
                onChangeText={setPoints}
                keyboardType="numeric"
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.addMoreButton}
            onPress={handleAddMore}
          >
            <Text style={styles.addMoreText}>ADD MORE</Text>
          </TouchableOpacity>
        </View>

        {/* Table Header */}
        <View style={styles.tableHeader}>
          <Text style={styles.tableHeaderText}>Digit</Text>
          <Text style={styles.tableHeaderText}>Points</Text>
          <Text style={styles.tableHeaderText}>Game Type</Text>
          <View style={styles.tableHeaderSpace} />
        </View>

        {/* Entries List */}
        <ScrollView style={styles.scrollView}>
          {entries.map(entry => (
            <View key={entry.id} style={styles.entryRow}>
              <Text style={styles.entryDigit}>{entry.digit}</Text>
              <Text style={styles.entryPoints}>{entry.points}</Text>
              <Text style={styles.entryGameType}>{entry.gameType}</Text>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(entry.id)}
              >
                <Text style={styles.deleteIcon}>🗑</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.summaryContainer}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totalBids}</Text>
              <Text style={styles.summaryLabel}>Bids</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totalPoints}</Text>
              <Text style={styles.summaryLabel}>Points</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>SUBMIT</Text>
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
              {gameTypes.map(type => (
                <TouchableOpacity
                  key={type.value}
                  style={[
                    styles.gameTypeOption,
                    { backgroundColor: type.color + '20' },
                  ]}
                  onPress={() => {
                    setGameType(type.value);
                    setShowGameTypeModal(false);
                  }}
                >
                  <View style={styles.gameTypeIcon}>
                    <Text style={styles.gameTypeIconText}>🎲</Text>
                  </View>
                  <Text style={styles.gameTypeOptionText}>{type.label}</Text>
                  <View
                    style={[
                      styles.gameTypeBadge,
                      { backgroundColor: type.color },
                    ]}
                  >
                    <Text style={styles.gameTypeBadgeText}>
                      {type.value === 'OPEN' ? '🔓' : '🔒'}
                    </Text>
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

export default NandiniMorningSinglePanaScreen;
