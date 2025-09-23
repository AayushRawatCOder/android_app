import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { styles } from './ChartsScreen.styles';
import { NavigationProps } from '../../../types';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
// For arrow icon

const chartOptions = [
  {
    id: 'market',
    title: 'Market Charts',
    description: 'Review your market charts with full details in one place',
    route: 'MarketChart',
  },
  {
    id: 'starline',
    title: 'Starline Charts',
    description: 'Review your starline charts with full details in one place',
    route: 'StarlineChart',
  },
  {
    id: 'jackpot',
    title: 'Jackpot Charts',
    description: 'Review your jackpot charts with full details in one place',
    route: 'JackpotChart',
  },
  {
    id: 'digit',
    title: 'Digit One Charts',
    description: 'Review your digit One charts with full details in one place',
    route: 'DigitOneChart',
  },
];

const ChartsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          {/* <Ionicons name="arrow-back" size={22} color="#fff" /> */}
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CHART</Text>
        <View style={styles.placeholder} />
      </View>

      {/* List */}
      <FlatList
        data={chartOptions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate(item.route)}
          >
            {/* Left Icon */}
            <View style={styles.iconContainer}>
              <Ionicons name="stats-chart" size={22} color="#fff" />
            </View>

            {/* Title + Description */}
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>

            {/* Right Arrow */}
            <View style={styles.arrowContainer}>
              {/* <Ionicons name="chevron-forward" size={20} color="#777" /> */}
              <Text style={styles.backIcon}>›</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default ChartsScreen;
