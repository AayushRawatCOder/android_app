// src/screens/profile/GameRateScreen/GameRateScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { styles } from './GameRateScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';

const gameRates = [
  {
    id: 'market',
    title: 'Market Rate',
    description: 'Review your market rate with full details in one place',
    route: 'MarketRateScreen',
  },
  {
    id: 'starline',
    title: 'Starline Rate',
    description: 'Review your starline rate with full details in one place',
    route: 'StarlineRateScreen',
  },
  {
    id: 'jackpot',
    title: 'Jackpot Rate',
    description: 'Review your jackpot rate with full details in one place',
    route: 'JackpotRateScreen',
  },
  {
    id: 'digitOne',
    title: 'Digit One Rate',
    description: 'Review your digit rate with full details in one place',
    route: 'DigitOneRateScreen',
  },
];

const GameRateScreen: React.FC<NavigationProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>GAME RATE</Text>
        <View style={styles.placeholder} />
      </View>

      {/* List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.ratesList}>
          {gameRates.map((rate) => (
            <TouchableOpacity
              key={rate.id}
              style={styles.rateCard}
              onPress={() => navigation.navigate(rate.route)}
            >
              <View style={styles.rateContent}>
                <Text style={styles.rateTitle}>{rate.title}</Text>
                <Text style={styles.rateDescription}>{rate.description}</Text>
              </View>
              <Text style={styles.rateArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GameRateScreen;
