// src/screens/home/HomeScreen/HomeScreen.tsx - Redesigned to match Figma
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { styles } from './HomeScreen.styles';
import { NavigationProps } from '../../../types';
import SidebarMenu from '../../../components/common/SidebarMenu';

const HomeScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const gameData = [
    {
      id: 1,
      name: 'KRANTI MORNING',
      result: '123-65-799',
      status: 'closed',
      statusText: 'Close For Today',
      openTime: '09:10 AM',
      closeTime: '10:10 AM',
      statusColor: '#FF6B6B',
    },
    {
      id: 2,
      name: 'KALYANI MORNING',
      result: '123-6*-***',
      status: 'running',
      statusText: 'Running for Close',
      openTime: '10:15 AM',
      closeTime: '11:15 AM',
      statusColor: '#FFA500',
      hasPlayButton: true,
      playButtonColor: '#FFA500',
    },
    {
      id: 3,
      name: 'NANDINI MORNING',
      result: '***_**_***',
      status: 'open',
      statusText: 'Running For Open',
      openTime: '11:20 AM',
      closeTime: '12:20 PM',
      statusColor: '#4CAF50',
      hasPlayButton: true,
      playButtonColor: '#4CAF50',
    },
    {
      id: 4,
      name: 'SRIDEVI',
      result: '***_**_***',
      status: 'open',
      statusText: 'Running For Open',
      openTime: '11:40 AM',
      closeTime: '12:40 PM',
      statusColor: '#4CAF50',
      hasPlayButton: true,
      playButtonColor: '#4CAF50',
    },
    {
      id: 5,
      name: 'TIME BAZAR',
      result: '***_**_***',
      status: 'open',
      statusText: 'Running For Open',
      openTime: '12:00 PM',
      closeTime: '01:00 PM',
      statusColor: '#4CAF50',
      hasPlayButton: true,
      playButtonColor: '#4CAF50',
    },
  ];

  const handleGamePress = (game: any) => {
    if (game.status !== 'closed') {
      navigation.navigate('GameDetails', { game });
    }
  };

  const renderGameCard = (game: any) => (
    <TouchableOpacity
      key={game.id}
      style={styles.gameCard}
      onPress={() => handleGamePress(game)}
      disabled={game.status === 'closed'}
    >
      <View style={styles.gameHeader}>
        <View style={styles.gameInfo}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.gameName}>{game.name}</Text>
        </View>
        {game.hasPlayButton && (
          <TouchableOpacity
            style={[styles.playButton, { backgroundColor: game.playButtonColor }]}
          >
            <Text style={styles.playButtonText}>▶ Play</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.gameResult}>{game.result}</Text>

      <View style={styles.gameFooter}>
        <Text style={[styles.gameStatus, { color: game.statusColor }]}>
          {game.statusText}
        </Text>
        <View style={styles.gameTimings}>
          <Text style={styles.gameTime}>Open : {game.openTime}</Text>
          <Text style={styles.gameTime}>Close : {game.closeTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.menuIcon}
              onPress={() => setSidebarVisible(true)}
            >
              <View style={styles.menuDot} />
              <View style={styles.menuDot} />
              <View style={styles.menuDot} />
              <View style={styles.menuDot} />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <Text style={styles.logoSana}>SANA</Text>
              <Text style={styles.logo777}>777</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.balanceButton}>
              <Text style={styles.rupeeIcon}>₹</Text>
              <Text style={styles.balanceText}>100</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.notificationButton}>
              <Text style={styles.notificationIcon}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tagline */}
        <View style={styles.taglineContainer}>
          <Text style={styles.taglineText}>
            Sana777 " India's Trusted Matka Platform Trusted by Mil
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.starlinesButton}>
            <Text style={styles.actionButtonText}>▶ Starlines</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickPlayButton}>
            <Text style={styles.actionButtonText}>▶ Quick Play</Text>
          </TouchableOpacity>
        </View>

        {/* Game Cards */}
        <View style={styles.gamesContainer}>
          {gameData.map(renderGameCard)}
        </View>
      </ScrollView>

      {/* Sidebar Menu */}
      <SidebarMenu
        isVisible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;