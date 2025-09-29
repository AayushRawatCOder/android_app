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
import ChartIcon from '../../../assets/icons/line - chart 15.png';
import backarrow from '../../../assets/icons/backarrow.png'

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
     <View style={styles.header}>
  <TouchableOpacity
    onPress={() => navigation.goBack()}
    style={styles.backButton}
  >
    <Image source={backarrow} style={styles.backIcon}/>
  </TouchableOpacity>
  <Text style={styles.headerTitle}>CHART</Text>
</View>

      <FlatList
        data={chartOptions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate(item.route)}
          >
            <View style={styles.iconContainer}>
              <Image source={ChartIcon} style={{ width: 24, height: 24, tintColor: '#fff' }} />
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>

            <View style={styles.arrowContainer}>
              <Text style={styles.arrowIcon}>›</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default ChartsScreen;