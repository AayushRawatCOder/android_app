// src/screens/profile/GameRateScreen/GameRateScreen.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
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
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>GAME RATE</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {gameRates.map(rate => (
            <TouchableOpacity
              key={rate.id}
              style={styles.rateCard}
              onPress={() => navigation.navigate(rate.route)}
              activeOpacity={0.7}
            >
              <View style={styles.rateIconContainer}>
                {/* <View style={styles.rateIcon}>
                  <Text style={styles.rupeeSymbol}>₹</Text>
                </View> */}
                <View style={styles.rateIcon}>
                  <Image
                    source={require('../../../assets/icons/currency-inr.png')}
                    style={styles.rupeeImage}
                  />
                </View>
              </View>

              <View style={styles.rateContent}>
                <Text style={styles.rateTitle}>{rate.title}</Text>
                <Text style={styles.rateDescription}>{rate.description}</Text>
              </View>

              <View style={styles.arrowContainer}>
                <Text style={styles.rateArrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default GameRateScreen;
