import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { styles } from './ChartsScreen.styles';
import { NavigationProps } from '../../../types';

const chartOptions = [
  { id: 'market', title: 'Market Charts', description: 'Review your market charts with full details in one place', route: 'MarketChart' },
  { id: 'starline', title: 'Starline Charts', description: 'Review your starline charts with full details in one place', route: 'StarlineChart' },
  { id: 'jackpot', title: 'Jackpot Charts', description: 'Review your jackpot charts with full details in one place', route: 'JackpotChart' },
  { id: 'digit', title: 'Digit One Charts', description: 'Review your digit one charts with full details in one place', route: 'DigitOneChart' },
];

const ChartsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CHART</Text>
        <View style={styles.placeholder} />
      </View>

      <FlatList
        data={chartOptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate(item.route)}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default ChartsScreen;
