import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './StarlineDashboard.styles';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png'
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

const gamesData = [
  {
    time: '10:00 AM',
    status: 'Close For Today',
    bidTime: '09:55 AM',
    number: '990-8',
  },
  {
    time: '11:00 AM',
    status: 'Running For Open',
    bidTime: '10:55 AM',
    number: '***-*',
  },
  {
    time: '12:00 PM',
    status: 'Running For Open',
    bidTime: '11:55 AM',
    number: '***-*',
  },
  {
    time: '01:00 PM',
    status: 'Running For Open',
    bidTime: '12:55 PM',
    number: '***-*',
  },
  {
    time: '02:00 PM',
    status: 'Running For Open',
    bidTime: '01:55 PM',
    number: '***-*',
  },
];

const StarlineDashboard: React.FC<NavigationProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'Starline' | 'Jackpot'>(
    'Starline',
  );

  const handleGamePress = (game: any) => {
    navigation.navigate('StarlineTimeSlotDashboard', { time: game.time, game });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
       <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STARLINE DASHBOARD</Text>
           <View style={styles.balanceContainer}>
                  <Image source={WalletIcon} style={styles.illusImage2} />
                  <Text style={styles.balanceIcon}>₹</Text>
                  <Text style={styles.balanceText}>100.0</Text>
                </View>
      </View>

      {/* Banner */}
      <View style={styles.bannerContainer}>
        <Text style={styles.bannerText}>
          Sana777 * India's Trusted Matka Platform Trusted by Mil
        </Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Starline' && styles.activeTab]}
          onPress={() => setActiveTab('Starline')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Starline' && styles.activeTabText,
            ]}
          >
            Starline
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Jackpot' && styles.activeTab]}
          onPress={() => setActiveTab('Jackpot')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Jackpot' && styles.activeTabText,
            ]}
          >
            Jackpot
          </Text>
        </TouchableOpacity>
      </View>

      {/* Game Type Cards */}
      <View style={styles.gameTypesContainer}>
        <View style={styles.gameTypeCard}>
          <View style={styles.cardTop}>
            <Text style={styles.gameTypeTitle}>Single Digit</Text>
          </View>
          <View style={styles.cardBottom}>
            <Text style={styles.gameTypeValue}>100</Text>
          </View>
        </View>

        <View style={styles.gameTypeCard}>
          <View style={styles.cardTop}>
            <Text style={styles.gameTypeTitle}>Single Pana</Text>
          </View>
          <View style={styles.cardBottom}>
            <Text style={styles.gameTypeValue}>100</Text>
          </View>
        </View>

        <View style={styles.gameTypeCard}>
          <View style={styles.cardTop}>
            <Text style={styles.gameTypeTitle}>Double Pana</Text>
          </View>
          <View style={styles.cardBottom}>
            <Text style={styles.gameTypeValue}>100</Text>
          </View>
        </View>

        <View style={styles.gameTypeCard}>
          <View style={styles.cardTop}>
            <Text style={styles.gameTypeTitle}>Triple Pana</Text>
          </View>
          <View style={styles.cardBottom}>
            <Text style={styles.gameTypeValue}>100</Text>
          </View>
        </View>
      </View>

      {/* Games List */}
      <ScrollView style={styles.content}>
        {gamesData.map((game, index) => (
          <View key={index} style={styles.gameCard}>
            {/* Left Section */}
            <View style={styles.leftSection}>
              <View style={styles.timeRow}>
                <Text style={styles.infoIcon}>ⓘ</Text>
                <Text style={styles.gameTime}>{game.time}</Text>
              </View>
              <Text
                style={[
                  styles.gameStatus,
                  game.status.includes('Close')
                    ? styles.closedStatusText
                    : styles.runningStatusText,
                ]}
              >
                {game.status}
              </Text>
            </View>

            {/* Center Section */}
            <View style={styles.centerSection}>
              <View style={styles.numberBadge}>
                <Text style={styles.gameNumber}>{game.number}</Text>
              </View>
              <Text style={styles.lastBid}>Bid Last Time : {game.bidTime}</Text>
            </View>

            {/* Right Section */}
            <View style={styles.rightSection}>
              <TouchableOpacity
                style={[
                  styles.playBtn,
                  game.status.includes('Close') && styles.disabledBtn,
                ]}
                disabled={game.status.includes('Close')}
                onPress={() => handleGamePress(game)}
              >
                <Text style={styles.playIcon}>▶</Text>
                <Text style={styles.playText}>
                  {game.status.includes('Close') ? '' : 'Play'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default StarlineDashboard;
