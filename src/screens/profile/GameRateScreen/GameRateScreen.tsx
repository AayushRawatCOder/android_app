// src/screens/profile/GameRateScreen/GameRateScreen.tsx
import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { styles } from './GameRateScreen.styles';
import { NavigationProps } from '../../../types';

const GameRateScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const gameRates = [
    {
      id: 'market',
      title: 'Market Rate',
      description: 'Review your market rate with full details in one place',
      icon: '₹',
      rate: '1:95'
    },
    {
      id: 'starline',
      title: 'Starline Rate',
      description: 'Review your starline rate with full details in one place',
      icon: '₹',
      rate: '1:95'
    },
    {
      id: 'jackpot',
      title: 'Jackpot Rate',
      description: 'Review your jackpot rate with full details in one place',
      icon: '₹',
      rate: '1:95'
    },
    {
      id: 'digitOne',
      title: 'Digit One Rate',
      description: 'Review your digit rate with full details in one place',
      icon: '₹',
      rate: '1:95'
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleRatePress = (rateId: string) => {
    // Handle rate selection - could navigate to detailed rate view
    console.log(`Selected rate: ${rateId}`);
  };

  const renderRateItem = (rate: any) => (
    <TouchableOpacity
      key={rate.id}
      style={styles.rateCard}
      onPress={() => handleRatePress(rate.id)}
    >
      <View style={styles.rateIcon}>
        <Text style={styles.rateIconText}>{rate.icon}</Text>
      </View>
      <View style={styles.rateContent}>
        <Text style={styles.rateTitle}>{rate.title}</Text>
        <Text style={styles.rateDescription}>{rate.description}</Text>
      </View>
      <View style={styles.rateValueContainer}>
        <Text style={styles.rateValue}>{rate.rate}</Text>
        <Text style={styles.rateArrow}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>GAME RATE</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.ratesList}>
          {gameRates.map(renderRateItem)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GameRateScreen;



