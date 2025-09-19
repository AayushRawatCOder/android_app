// src/screens/games/GameDetailsScreen/GameDetailsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { styles } from './GameDetailsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const GameDetailsScreen: React.FC<NavigationProps> = ({ navigation, route }) => {
  const game = route?.params?.game || {
    name: 'KALYAN MORNING',
    time: '09:30 AM',
    status: 'open',
    result: '124-49-679'
  };

  const [selectedBetType, setSelectedBetType] = useState('single');
  const [amount, setAmount] = useState('10');

  const betTypes = [
    { id: 'single', name: 'Single Digit', minAmount: 10 },
    { id: 'jodi', name: 'Jodi Digit', minAmount: 10 },
    { id: 'single_pana', name: 'Single Pana', minAmount: 10 },
    { id: 'double_pana', name: 'Double Pana', minAmount: 10 },
    { id: 'triple_pana', name: 'Triple Pana', minAmount: 10 },
  ];

  const quickAmounts = [10, 50, 100, 500, 1000];

  const handleBetTypeSelect = (betType: string) => {
    setSelectedBetType(betType);
  };

  const handleAmountSelect = (selectedAmount: number) => {
    setAmount(selectedAmount.toString());
  };

  const handlePlaceBet = () => {
    if (!amount || parseInt(amount) < 10) {
      Alert.alert('Error', 'Minimum bet amount is ₹10');
      return;
    }

    Alert.alert(
      'Confirm Bet',
      `Place bet of ₹${amount} on ${game.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            Alert.alert('Success', 'Bet placed successfully!');
            navigation.goBack();
          }
        }
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return '#4CAF50';
      case 'close': return '#F44336';
      case 'betting': return '#FF9800';
      default: return '#757575';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Game Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.gameInfoCard}>
          <View style={styles.gameHeader}>
            <Text style={styles.gameName}>{game.name}</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(game.status) }]}>
              <Text style={styles.statusText}>{game.status.toUpperCase()}</Text>
            </View>
          </View>

          <View style={styles.gameDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Market Time:</Text>
              <Text style={styles.detailValue}>{game.time}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Last Result:</Text>
              <Text style={styles.detailValue}>{game.result}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bettingSection}>
          <Text style={styles.sectionTitle}>Select Bet Type</Text>

          <View style={styles.betTypesGrid}>
            {betTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.betTypeCard,
                  selectedBetType === type.id && styles.selectedBetType,
                ]}
                onPress={() => handleBetTypeSelect(type.id)}
              >
                <Text style={[
                  styles.betTypeName,
                  selectedBetType === type.id && styles.selectedBetTypeName,
                ]}>
                  {type.name}
                </Text>
                <Text style={[
                  styles.betTypeAmount,
                  selectedBetType === type.id && styles.selectedBetTypeAmount,
                ]}>
                  Min: ₹{type.minAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.sectionTitle}>Bet Amount</Text>

          <View style={styles.quickAmounts}>
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                style={[
                  styles.amountButton,
                  amount === quickAmount.toString() && styles.selectedAmount,
                ]}
                onPress={() => handleAmountSelect(quickAmount)}
              >
                <Text style={[
                  styles.amountButtonText,
                  amount === quickAmount.toString() && styles.selectedAmountText,
                ]}>
                  ₹{quickAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.warningSection}>
          <Text style={styles.warningText}>
            ⚠️ Important: Please bet responsibly. Never bet more than you can afford to lose.
          </Text>
        </View>

        <View style={styles.placeBetSection}>
          <Button
            title={`PLACE BET - ₹${amount}`}
            onPress={handlePlaceBet}
            variant="primary"
            size="large"
            disabled={game.status === 'close'}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GameDetailsScreen;