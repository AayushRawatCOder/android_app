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
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
import { NavigationProps } from '../../../types';
import { styles } from './NandiniMorningSingleDigitBulkScreen.styles';


const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

const NandiniMorningSingleDigitBulkScreen:React.FC<NavigationProps> = ({ navigation }) => {
  const [gameType, setGameType] = useState('OPEN');
  const [points, setPoints] = useState('');
  const [selectedDigits, setSelectedDigits] = useState<{ [key: number]: string }>({});
  const [userBalance] = useState('100');
  const [isGameTypeModalVisible, setGameTypeModalVisible] = useState(false);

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
    Alert.alert('Success', `Game: ${gameType}\n${JSON.stringify(selectedDigits)}`);
  };

  const handleGameTypeSelect = (type: string) => {
    setGameType(type);
    setGameTypeModalVisible(false);
  };

  const totalBids = Object.keys(selectedDigits).length;
  const totalPoints = Object.values(selectedDigits).reduce(
    (sum, p) => sum + (parseInt(p) || 0),
    0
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
          <Text style={commonstyles.balanceText}>{userBalance}</Text>
        </View>
      </View>

      {/* Body */}
      <ScrollView contentContainerStyle={styles.content}>
        {/* Game Type & Points */}
        <View style={styles.inputRow}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setGameTypeModalVisible(true)}
          >
            <Text style={styles.dropdownText}>{gameType}</Text>
            <Icon name="arrow-drop-down" size={22} color="#333" />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            value={points}
            onChangeText={setPoints}
            keyboardType="number-pad"
            placeholder="Enter Points"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Digits */}
        <View style={styles.grid}>
          {digits.map(digit => (
            <TouchableOpacity
              key={digit}
              style={[
                styles.digitBtn,
                selectedDigits[digit] && styles.digitBtnActive,
              ]}
              onPress={() => handleDigitPress(digit)}
            >
              <Text
                style={[
                  styles.digitText,
                  selectedDigits[digit] && styles.digitTextActive,
                ]}
              >
                {digit}
              </Text>
              {selectedDigits[digit] && (
                <Text style={styles.pointsText}>{selectedDigits[digit]}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer Row */}
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>{totalBids} Bids</Text>
          <Text style={styles.footerText}>{totalPoints} Points</Text>
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={[
            styles.submitBtn,
            totalBids === 0 && styles.submitBtnDisabled,
          ]}
          onPress={handleSubmit}
          disabled={totalBids === 0}
        >
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal for Game Type */}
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
                <Text style={styles.modalTitle}>Select Game Type</Text>

                <TouchableOpacity
                  style={[
                    styles.modalOption,
                    gameType === 'OPEN' && styles.modalOptionSelected,
                  ]}
                  onPress={() => handleGameTypeSelect('OPEN')}
                >
                  <Icon name="lock-open" size={20} color="#fff" />
                  <Text style={styles.modalOptionText}>OPEN</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.modalOption,
                    gameType === 'CLOSE' && styles.modalOptionSelected,
                  ]}
                  onPress={() => handleGameTypeSelect('CLOSE')}
                >
                  <Icon name="lock" size={20} color="#fff" />
                  <Text style={styles.modalOptionText}>CLOSE</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

export default NandiniMorningSingleDigitBulkScreen;
