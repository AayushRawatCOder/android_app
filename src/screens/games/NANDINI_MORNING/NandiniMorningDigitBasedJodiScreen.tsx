import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { styles } from './NandiniMorningDigitBasedJodiScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface DigitEntry {
  id: string;
  digit: string;
  points: string;
  gameType: string;
}

const NandiniMorningDigitBasedJodiScreen: React.FC = () => {
  const [leftDigit, setLeftDigit] = useState('');
  const [rightDigit, setRightDigit] = useState('');
  const [points, setPoints] = useState('');
  const [userBalance] = useState('100');
  const [entries, setEntries] = useState<DigitEntry[]>([
    { id: '1', digit: '10', points: '10', gameType: 'Close' },
    { id: '2', digit: '12', points: '20', gameType: 'Close' },
    { id: '3', digit: '78', points: '12', gameType: 'Close' },
  ]);

  const totalBids = entries.length;
  const totalPoints = entries.reduce(
    (sum, entry) => sum + parseInt(entry.points || '0'),
    0,
  );

  const handleAddMore = () => {
    if (leftDigit.trim() && rightDigit.trim() && points.trim()) {
      const combinedDigit = `${leftDigit}-${rightDigit}`; // or whatever format you prefer
      const newEntry: DigitEntry = {
        id: Date.now().toString(),
        digit: combinedDigit,
        points,
        
      };
      setEntries([...entries, newEntry]);
      setLeftDigit('');
      setRightDigit('');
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
          <Text style={styles.headerTitle}>NANDINI MORNING - DIGIT JODI </Text>
          <View style={styles.wallet}>
            <Icon name="account-balance-wallet" size={16} color="#fff" />
            <Text style={styles.walletText}>₹ {userBalance}</Text>
          </View>
        </View>

        {/* Input Section */}
        <View style={styles.inputSection}>
          <View style={styles.inputRow}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Left Digit</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Left Digit"
                placeholderTextColor="#999"
                value={leftDigit}
                onChangeText={setLeftDigit}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Right Digit</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Right Digit"
                placeholderTextColor="#999"
                value={rightDigit}
                onChangeText={setRightDigit}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.pointsRow}>
            <View style={styles.pointsContainer}>
              <Text style={styles.inputLabel}>Points</Text>
              <TextInput
                style={styles.pointsInput}
                placeholder="Enter Points"
                placeholderTextColor="#999"
                value={points}
                onChangeText={setPoints}
                keyboardType="numeric"
              />
            </View>
            <TouchableOpacity
              style={styles.addMoreButton}
              onPress={handleAddMore}
            >
              <Text style={styles.addMoreText}>ADD MORE</Text>
            </TouchableOpacity>
          </View>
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
      </View>
    </SafeAreaView>
  );
};

export default NandiniMorningDigitBasedJodiScreen;
