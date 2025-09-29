// src/screens/games/GamesScreen/GamesScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { styles } from './GamesScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

const GamesScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const gameTypes = [
    { id: 1, name: 'Single Digit', description: 'Bet on single number', minBet: 10 },
    { id: 2, name: 'Jodi Digit', description: 'Two digit combination', minBet: 10 },
    { id: 3, name: 'Single Pana', description: 'Three digit single pana', minBet: 10 },
    { id: 4, name: 'Double Pana', description: 'Three digit double pana', minBet: 10 },
    { id: 5, name: 'Triple Pana', description: 'Three digit triple pana', minBet: 10 },
  ];

  const handleGameSelect = (game: any) => {
    navigation.navigate('GameDetails', { game });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Games</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Game Types</Text>

          {gameTypes.map((game) => (
            <TouchableOpacity
              key={game.id}
              style={styles.gameCard}
              onPress={() => handleGameSelect(game)}
            >
              <View style={styles.gameInfo}>
                <Text style={styles.gameName}>{game.name}</Text>
                <Text style={styles.gameDescription}>{game.description}</Text>
                <Text style={styles.minBet}>Min Bet: ₹{game.minBet}</Text>
              </View>
              <View style={styles.playButton}>
                <Text style={styles.playButtonText}>PLAY</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.warningSection}>
          <Text style={styles.warningTitle}>Important Notice</Text>
          <Text style={styles.warningText}>
            Please play responsibly. Set spending limits and never bet more than you can afford to lose.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GamesScreen;