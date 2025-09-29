// src/screens/profile/SetReminderScreen/SetReminderScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './SetReminderScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import moonIcon from '../../../assets/icons/moon.png'
import sunIcon from '../../../assets/icons/sun (1).png'
import sunriseIcon from '../../../assets/icons/sunrise-svgrepo-com 1.png'
import backarrow from '../../../assets/icons/backarrow.png'

const SetReminderScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [morningGamesEnabled, setMorningGamesEnabled] = useState(true);
  const [dayGamesEnabled, setDayGamesEnabled] = useState(true);
  const [nightGamesEnabled, setNightGamesEnabled] = useState(false);

  const [gameReminders, setGameReminders] = useState({
    krantiMorning: true,
    nandiniMorning: true,
    kalyaniMorning: true,
    sridevi: true,
    timeBazar: true,
    madhurDay: true,
    nandiniDay: true,
    milanDay: true,
    karintiDay: true,
    kalyaniDay: true,
    kalyan: true,
    krantiNight: false,
  });

  const handleBack = () => {
    navigation.goBack();
  };

  const toggleMorningGames = () => {
    const newState = !morningGamesEnabled;
    setMorningGamesEnabled(newState);
    setGameReminders(prev => ({
      ...prev,
      krantiMorning: newState,
      nandiniMorning: newState,
      kalyaniMorning: newState,
      sridevi: newState,
    }));
  };

  const toggleDayGames = () => {
    const newState = !dayGamesEnabled;
    setDayGamesEnabled(newState);
    setGameReminders(prev => ({
      ...prev,
      timeBazar: newState,
      madhurDay: newState,
      nandiniDay: newState,
      milanDay: newState,
      karintiDay: newState,
      kalyaniDay: newState,
      kalyan: newState,
    }));
  };

  const toggleNightGames = () => {
    const newState = !nightGamesEnabled;
    setNightGamesEnabled(newState);
    setGameReminders(prev => ({
      ...prev,
      krantiNight: newState,
    }));
  };

  const toggleGameReminder = (game: string) => {
    setGameReminders(prev => ({
      ...prev,
      [game]: !prev[game]
    }));
  };

  const renderToggle = (isEnabled: boolean) => (
    <View style={[styles.toggle, isEnabled && styles.toggleActive]}>
      <View style={[styles.toggleThumb, isEnabled && styles.toggleThumbActive]} />
    </View>
  );

  const renderGameItem = (gameName: string, gameKey: keyof typeof gameReminders) => (
    <TouchableOpacity
      key={gameKey}
      style={styles.gameItem}
      onPress={() => toggleGameReminder(gameKey)}
    >
      <Text style={styles.gameText}>{gameName}</Text>
      {renderToggle(gameReminders[gameKey])}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>SET REMINDER</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={toggleMorningGames}>
            <Image source={sunriseIcon} style={styles.sectionIcon}/>
            <Text style={styles.sectionTitle}>MORNING GAMES</Text>
            {renderToggle(morningGamesEnabled)}
          </TouchableOpacity>

          <View style={styles.gamesList}>
            {renderGameItem('KRANTI MORNING', 'krantiMorning')}
            {renderGameItem('NANDINI MORNING', 'nandiniMorning')}
            {renderGameItem('KALYANI MORNING', 'kalyaniMorning')}
            {renderGameItem('SRIDEVI', 'sridevi')}
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={toggleDayGames}>
            <Image source={sunIcon} style={styles.sectionIcon}/>
            <Text style={styles.sectionTitle}>DAY GAMES</Text>
            {renderToggle(dayGamesEnabled)}
          </TouchableOpacity>

          <View style={styles.gamesList}>
            {renderGameItem('TIME BAZAR', 'timeBazar')}
            {renderGameItem('MADHUR DAY', 'madhurDay')}
            {renderGameItem('NANDINI DAY', 'nandiniDay')}
            {renderGameItem('MILAN DAY', 'milanDay')}
            {renderGameItem('KARINTI DAY', 'karintiDay')}
            {renderGameItem('KALYANI DAY', 'kalyaniDay')}
            {renderGameItem('KALYAN', 'kalyan')}
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={toggleNightGames}>
            <Image source={moonIcon} style={styles.sectionIcon}/>
            <Text style={styles.sectionTitle}>NIGHT GAMES</Text>
            {renderToggle(nightGamesEnabled)}
          </TouchableOpacity>

          <View style={styles.gamesList}>
            {renderGameItem('KARINTI NIGHT', 'krantiNight')}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SetReminderScreen;