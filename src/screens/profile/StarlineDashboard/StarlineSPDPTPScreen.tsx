// StarlineSPDPTPScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './StarlineSPDPTPScreen.styles';
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

interface Bid {
  id: number;
  digit: string;
  points: string;
}

const StarlineSPDPTPScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { time } = route.params;

  const [currentDigit, setCurrentDigit] = useState('');
  const [currentPoints, setCurrentPoints] = useState('');
  const [bids, setBids] = useState<Bid[]>([]);
  const [activeTab, setActiveTab] = useState('Points');
  const [selectedType, setSelectedType] = useState('SP'); // SP, DP, TP

  const handleAddBid = () => {
    if (!currentDigit.trim() || !currentPoints.trim()) {
      Alert.alert('Error', 'Please enter both digit and points');
      return;
    }

    const newBid: Bid = {
      id: Date.now(),
      digit: currentDigit,
      points: currentPoints,
    };

    setBids([...bids, newBid]);
    setCurrentDigit('');
    setCurrentPoints('');
  };

  const handleSubmit = () => {
    if (bids.length === 0) {
      Alert.alert('Error', 'Please add at least one bid before submitting');
      return;
    }

    const totalPoints = bids.reduce(
      (sum, bid) => sum + parseInt(bid.points || '0'),
      0,
    );
    Alert.alert('Success', `Bids submitted!\nTotal Points: ${totalPoints}`);
  };

  const renderTypeCheckbox = (type: string, label: string) => (
    <TouchableOpacity
      style={[
        styles.typeCheckbox,
        selectedType === type && styles.typeCheckboxSelected,
      ]}
      onPress={() => setSelectedType(type)}
    >
      <View
        style={[
          styles.checkbox,
          selectedType === type && styles.checkboxSelected,
        ]}
      >
        {selectedType === type && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text
        style={[
          styles.typeLabel,
          selectedType === type && styles.typeLabelSelected,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
                  <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>SP DP TP</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        {/* SP DP TP Checkboxes */}
        <View style={styles.typeContainer}>
          {renderTypeCheckbox('SP', 'SP')}
          {renderTypeCheckbox('DP', 'DP')}
          {renderTypeCheckbox('TP', 'TP')}
        </View>

        {/* Input Section */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Single Digit</Text>
          <Text style={styles.inputLabel}>Points</Text>
        </View>

        {/* <View style={styles.row}>
          <TextInput
            style={styles.input}
            value={currentDigit}
            onChangeText={setCurrentDigit}
            placeholder="Enter Single Digit"
            keyboardType="number-pad"
            maxLength={2}
          />
          <TextInput
            style={styles.input}
            value={currentPoints}
            onChangeText={setCurrentPoints}
            placeholder="Enter Points"
            keyboardType="number-pad"
          />
        </View> */}
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.inputLeft]}
            value={currentDigit}
            onChangeText={setCurrentDigit}
            placeholder="Enter Single Digit"
            keyboardType="number-pad"
            maxLength={2}
          />
          <TextInput
            style={[styles.input, styles.inputRight]}
            value={currentPoints}
            onChangeText={setCurrentPoints}
            placeholder="Enter Points"
            keyboardType="number-pad"
          />
        </View>

        <TouchableOpacity style={styles.addMoreButton} onPress={handleAddBid}>
          <Text style={styles.addMoreText}>ADD MORE</Text>
        </TouchableOpacity>

        {/* Display added bids */}
        {bids.length > 0 && (
          <View style={styles.bidsContainer}>
            <Text style={styles.bidsTitle}>Added Bids:</Text>
            {bids.map(bid => (
              <View key={bid.id} style={styles.bidItem}>
                <Text style={styles.bidText}>Digit: {bid.digit}</Text>
                <Text style={styles.bidText}>Points: {bid.points}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Bids' && styles.activeTab]}
          onPress={() => setActiveTab('Bids')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Bids' && styles.activeTabText,
            ]}
          >
            Bids
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Points' && styles.activeTab]}
          onPress={() => setActiveTab('Points')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Points' && styles.activeTabText,
            ]}
          >
            Points
          </Text>
        </TouchableOpacity>
      </View>

      {/* Submit Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default StarlineSPDPTPScreen;
