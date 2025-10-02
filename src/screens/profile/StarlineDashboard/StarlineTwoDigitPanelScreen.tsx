// StarlineTwoDigitPanelScreen.tsx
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
import { styles } from './StarlineTwoDigitPanelScreen.styles';
import {commonstyles } from './common.style'
import backarrow from "../../../assets/icons/backarrow.png";
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

interface Bid {
  id: number;
  digit: string;
  points: string;
}

const StarlineTwoDigitPanelScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { time } = route.params;

  const [currentDigit, setCurrentDigit] = useState('');
  const [currentPoints, setCurrentPoints] = useState('');
  const [bids, setBids] = useState<Bid[]>([]);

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
    const [activeTab, setActiveTab] = useState("Points");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
                       <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>TWO DIGIT PANEL</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <TextInput
            style={styles.input}
            value={currentDigit}
            onChangeText={setCurrentDigit}
            placeholder="Enter Digit"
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
        </View>

        <TouchableOpacity style={styles.addMoreButton} onPress={handleAddBid}>
          <Text style={styles.addMoreText}>ADD MORE</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom bar */}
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
      <View style={styles.bottomBar}>
        <Text style={styles.bottomTab}></Text>
        <Text style={styles.bottomTab}></Text>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default StarlineTwoDigitPanelScreen;
