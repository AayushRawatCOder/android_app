import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialIcons";
import { styles } from "./NandiniMorningChoicePanaScreen.styles";

interface Entry {
  id: string;
  digit: string;
  points: string;
  gameType: string;
}

const NandiniMorningChoicePanaScreen = () => {
  const [gameType, setGameType] = useState("OPEN");
  const [sp, setSp] = useState(false);
  const [dp, setDp] = useState(false);
  const [tp, setTp] = useState(false);
  const [digit, setDigit] = useState("");
  const [points, setPoints] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [userBalance] = useState("100");
  const [showGameTypeModal, setShowGameTypeModal] = useState(false);

  const gameTypes = [
    { label: 'NANDINI MORNING OPEN', value: 'OPEN', color: '#4CAF50' },
    { label: 'NANDINI MORNING CLOSE', value: 'CLOSE', color: '#FFC107' },
  ];

  const totalBids = entries.length;
  const totalPoints = entries.reduce(
    (sum, e) => sum + parseInt(e.points || "0"),
    0
  );

  const handleAddMore = () => {
    if (digit.trim() && points.trim()) {
      const newEntry: Entry = {
        id: Date.now().toString(),
        digit,
        points,
        gameType,
      };
      setEntries([...entries, newEntry]);
      setDigit("");
      setPoints("");
    }
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            NANDINI MORNING - CHOICE PANA
          </Text>
          <View style={styles.wallet}>
            <Icon name="account-balance-wallet" size={16} color="#fff" />
            <Text style={styles.walletText}>₹ {userBalance}</Text>
          </View>
        </View>

        {/* Game Type Dropdown */}
        <View style={styles.inputSection}>
          <TouchableOpacity 
            style={styles.dropdown}
            onPress={() => setShowGameTypeModal(true)}
          >
            <Text style={styles.dropdownText}>{gameType}</Text>
            <Icon name="arrow-drop-down" size={20} color="#666" />
          </TouchableOpacity>

          {/* Checkboxes */}
          <View style={styles.checkboxRow}>
            <TouchableOpacity
              style={[styles.checkbox, sp && styles.checkboxActive]}
              onPress={() => setSp(!sp)}
            >
              <Text style={styles.checkboxLabel}>SP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.checkbox, dp && styles.checkboxActive]}
              onPress={() => setDp(!dp)}
            >
              <Text style={styles.checkboxLabel}>DP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.checkbox, tp && styles.checkboxActive]}
              onPress={() => setTp(!tp)}
            >
              <Text style={styles.checkboxLabel}>TP</Text>
            </TouchableOpacity>
          </View>

          {/* Digit Inputs */}
          <View style={styles.tripleInputRow}>
            <TouchableOpacity style={styles.digitInput}>
              <Text style={styles.digitText}>Left Digit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.digitInput}>
              <Text style={styles.digitText}>Middle Digit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.digitInput}>
              <Text style={styles.digitText}>Right Digit</Text>
            </TouchableOpacity>
          </View>

          {/* Points */}
          <View style={styles.pointsRow}>
            <TextInput
              style={styles.pointsInput}
              placeholder="Enter Points"
              placeholderTextColor="#999"
              value={points}
              onChangeText={setPoints}
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddMore}
            >
              <Text style={styles.addButtonText}>ADD MORE</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Table */}
        <View style={styles.tableHeader}>
          <Text style={styles.tableHeaderText}>Digit</Text>
          <Text style={styles.tableHeaderText}>Points</Text>
          <Text style={styles.tableHeaderText}>Game Type</Text>
          <View style={{ width: 30 }} />
        </View>

        <ScrollView style={styles.scrollView}>
          {entries.map((entry) => (
            <View key={entry.id} style={styles.entryRow}>
              <Text style={styles.entryDigit}>{entry.digit}</Text>
              <Text style={styles.entryPoints}>{entry.points}</Text>
              <Text style={styles.entryGameType}>{entry.gameType}</Text>
              <TouchableOpacity onPress={() => handleDelete(entry.id)}>
                <Icon name="delete" size={20} color="red" />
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
          <TouchableOpacity style={styles.submitButton}>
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

export default NandiniMorningChoicePanaScreen;