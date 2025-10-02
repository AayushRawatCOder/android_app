// NandiniMorningSingleDigitBulkScreen.tsx
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Alert, 
  Modal,
  TouchableWithoutFeedback,
  Image
} from 'react-native';
import { styles } from './NandiniMorningSingleDigitBulkScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
import { NavigationProps } from '../../../types';

const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

const NandiniMorningSingleDigitBulkScreen:React.FC<NavigationProps> = ({ navigation }) => {
  const [gameType, setGameType] = useState('OPEN');
  const [points, setPoints] = useState('');
  const [selectedDigits, setSelectedDigits] = useState<{ [key: number]: string }>({});
  const [isGameTypeModalVisible, setGameTypeModalVisible] = useState(false);
  const [userBalance, setUserBalance] = useState('100');

  const handleDigitPress = (digit: number) => {
    if (!points) {
      Alert.alert('Error', 'Please enter points first');
      return;
    }

    setSelectedDigits(prev => ({
      ...prev,
      [digit]: points,
    }));
  };

  const handleSubmit = () => {
    if (Object.keys(selectedDigits).length === 0) {
      Alert.alert('Error', 'Please select at least one digit');
      return;
    }
    console.log('Submitted:', { gameType, selectedDigits });
    Alert.alert('Success', `Game Type: ${gameType}\nSelections: ${JSON.stringify(selectedDigits)}`);
  };

  const handleGameTypeSelect = (type: string) => {
    setGameType(type);
    setGameTypeModalVisible(false);
  };

  const clearSelection = () => {
    setSelectedDigits({});
  };

  // Calculate totals for footer
  const totalBids = Object.keys(selectedDigits).length;
  const totalPoints = Object.values(selectedDigits).reduce((sum, point) => {
    return sum + (parseInt(point) || 0);
  }, 0);

  const GameTypeModal = () => (
    <Modal
      visible={isGameTypeModalVisible}
      transparent
      animationType="fade"
      onRequestClose={() => setGameTypeModalVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => setGameTypeModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Game Type</Text>
                <TouchableOpacity 
                  style={styles.closeButton}
                  onPress={() => setGameTypeModalVisible(false)}
                >
                  <Icon name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>

              {/* Game Type Options */}
              <View style={styles.gameTypeOptions}>
                <TouchableOpacity
                  style={[
                    styles.gameTypeOption,
                    styles.openOption,
                    gameType === 'OPEN' && styles.selectedOption
                  ]}
                  onPress={() => handleGameTypeSelect('OPEN')}
                >
                  <View style={styles.optionContent}>
                    <Icon name="lock-open" size={24} color="#fff" />
                    <Text style={styles.optionText}>OPEN</Text>
                  </View>
                  <View style={styles.badge}>
                    <Icon name="check-circle" size={16} color="#fff" />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.gameTypeOption,
                    styles.closeOption,
                    gameType === 'CLOSE' && styles.selectedOption
                  ]}
                  onPress={() => handleGameTypeSelect('CLOSE')}
                >
                  <View style={styles.optionContent}>
                    <Icon name="lock" size={24} color="#fff" />
                    <Text style={styles.optionText}>CLOSE</Text>
                  </View>
                  <View style={styles.badge}>
                    <Icon name="check-circle" size={16} color="#fff" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
                       <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>NANDNI MORNING - SINGLE DI</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Game Type & Points Section */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionLabel}>Game Type</Text>
          <TouchableOpacity 
            style={styles.gameTypeSelector}
            onPress={() => setGameTypeModalVisible(true)}
          >
            <Text style={styles.gameTypeText}>{gameType}</Text>
            <Icon name="arrow-drop-down" size={24} color="#666" />
          </TouchableOpacity>

          <Text style={styles.sectionLabel}>Points</Text>
          <TextInput
            style={styles.input}
            value={points}
            onChangeText={setPoints}
            keyboardType="number-pad"
            placeholder="Enter points"
            placeholderTextColor="#999"
          />
        </View>

        {/* Digits Grid */}
        <View style={styles.digitsContainer}>
          {digits.map(digit => (
            <TouchableOpacity
              key={digit}
              style={[
                styles.digitButton,
                selectedDigits[digit] && styles.selectedDigitButton
              ]}
              onPress={() => handleDigitPress(digit)}
            >
              <Text style={[
                styles.digitText,
                selectedDigits[digit] && styles.selectedDigitText
              ]}>
                {digit}
              </Text>
              {selectedDigits[digit] && (
                <Text style={styles.pointsText}>- {selectedDigits[digit]}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[
            styles.submitButton,
            Object.keys(selectedDigits).length === 0 && styles.submitButtonDisabled
          ]} 
          onPress={handleSubmit}
          disabled={Object.keys(selectedDigits).length === 0}
        >
          <Text style={styles.submitButtonText}>
            SUBMIT
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Bids</Text>
          <Text style={styles.footerValue}>{totalBids}</Text>
        </View>
        <View style={styles.footerSeparator} />
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Points</Text>
          <Text style={styles.footerValue}>{totalPoints}</Text>
        </View>
      </View>

      {/* Game Type Modal */}
      <GameTypeModal />
    </SafeAreaView>
  );
};

export default NandiniMorningSingleDigitBulkScreen;