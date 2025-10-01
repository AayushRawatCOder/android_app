// src/screens/HomeScreen.tsx
import React, { useState } from 'react';
import { Image, View } from 'react-native';
import AppHeader from '../../../components/common/AppHeader';
import SidebarMenuScreen from '../../profile/SidebarMenuScreen';
import { styles } from './HomeScreen.styles';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  FlatList,
  Modal,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import AnimatedSidebar from '../../profile/SidebarMenuScreen/AnimatedSidebar';
import info from '../../../assets/icons/fi-rr-info.png';
import playcircle from '../../../assets/icons/i.png';
import CloseIcon from '../../../assets/icons/close.png';

type Game = {
  id: string;
  name: string;
  result: string;
  status: 'closed' | 'running' | 'open';
  statusText: string;
  openTime: string;
  closeTime: string;
  statusColor: string;
  hasPlayButton?: boolean;
  playButtonColor?: string;
};

type RootStackParamList = {
  Home: undefined;
  GameDetails: { game: Game };
  SidebarMenuScreen: undefined;
};

type HomeScreenNav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigation = useNavigation<HomeScreenNav>();

  const gameData = [
    {
      id: '1',
      name: 'KRANTI MORNING',
      result: '123-65-799',
      status: 'closed',
      statusText: 'Close For Today',
      openTime: '9:05 AM',
      closeTime: '9:05 AM',
      statusColor: '#FF6B6B',
    },
    {
      id: '2',
      name: 'KALYANI MORNING',
      result: '123-6*-***',
      status: 'running',
      statusText: 'Running for Close',
      openTime: '10:15 AM',
      closeTime: '11:15 AM',
      statusColor: '#F2A000',
      hasPlayButton: true,
      playButtonColor: '#F2C94C',
    },
    {
      id: '3',
      name: 'NANDINI MORNING',
      result: '***-**-***',
      status: 'open',
      statusText: 'Running For Open',
      openTime: '11:20 AM',
      closeTime: '12:20 PM',
      statusColor: '#27AE60',
      hasPlayButton: true,
      playButtonColor: '#27AE60',
    },
    {
      id: '4',
      name: 'SRIDEVI',
      result: '***-**-***',
      status: 'open',
      statusText: 'Running For Open',
      openTime: '11:40 AM',
      closeTime: '12:40 PM',
      statusColor: '#27AE60',
      hasPlayButton: true,
      playButtonColor: '#27AE60',
    },
    {
      id: '5',
      name: 'TIME BAZAR',
      result: '***-**-***',
      status: 'open',
      statusText: 'Running For Open',
      openTime: '12:00 PM',
      closeTime: '01:00 PM',
      statusColor: '#27AE60',
      hasPlayButton: true,
      playButtonColor: '#27AE60',
    },
  ];

  const handleCardPress = (game: Game) => {
    setSelectedGame(game);
    setIsModalOpen(true);
  };

  const handlePlayPress = (game: Game) => {
    navigation.navigate('GameDetails', { game });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGame(null);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const renderGameCard = ({ item }: { item: Game }) => (
    <TouchableOpacity
      style={[
        styles.gameCard,
        item.status === 'closed' ? styles.gameCardDisabled : null,
      ]}
      onPress={() => handleCardPress(item)}
      activeOpacity={0.85}
      disabled={item.status === 'closed'}
    >
      <View style={styles.gameHeader}>
        <View style={styles.gameInfo}>
          <Image source={info} />
          <Text style={styles.gameName}>{item.name}</Text>
        </View>
        {item.hasPlayButton && (
          <TouchableOpacity
            style={[
              styles.playButton,
              { backgroundColor: item.playButtonColor },
            ]}
            onPress={() => handlePlayPress(item)}
            activeOpacity={0.9}
          >
            <Image source={playcircle} />
            <Text style={styles.playButtonText}>Play</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.gameResult}>{item.result}</Text>
      <View style={styles.gameFooter}>
        <View style={styles.gameTimings}>
          <Text style={[styles.gameStatus, { color: item.statusColor }]}>
            {item.statusText}
          </Text>
          <Text style={styles.gameTime}>Open: {item.openTime}</Text>
          <Text style={styles.gameTime}>Close: {item.closeTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.homeContainer}>
      <AppHeader
        balance={100}
        navigation={navigation}
        showMenuButton={true}
        onMenuPress={handleMenuToggle}
      />
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.pillButton, { backgroundColor: '#D70F2F' }]}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('StarlineDashboard')}
        >
          <Image source={playcircle} style={styles.pillIconLeft} />
          <Text style={styles.actionButtonText}>Starlines</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.pillButton, { backgroundColor: '#D70F2F' }]}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('NandiniMorningDashboard')}
        >
          <Image source={playcircle} style={styles.pillIconLeft} />
          <Text style={styles.actionButtonText}>Quick Play</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={gameData}
        renderItem={renderGameCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.gamesContainer}
      />

      <Modal
        visible={isModalOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <TouchableOpacity style={styles.modalClose} onPress={closeModal}>
              <Image source={CloseIcon} style={styles.pillIconLeft} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{selectedGame?.name}</Text>
            <Text style={styles.modalDate}>
              Monday 05/07/2025 .{' '}
              <Text style={styles.modalStatus}>{selectedGame?.statusText}</Text>
            </Text>

            <View style={[styles.modalOpenSection]}>
              <Text style={[styles.modalSectionOpenTitle, { color: '#000' }]}>
                OPEN
              </Text>
              <View style={styles.modalTimeRow}>
                <Text style={styles.modalTimeLabel}>Open Result Time</Text>
                <Text style={styles.modalTimeValue}>
                  {selectedGame?.openTime}
                </Text>
              </View>
              <View style={styles.modalTimeRow}>
                <Text style={styles.modalTimeLabel}>Open BID Last Time</Text>
                <Text style={styles.modalTimeValue}>
                  {selectedGame?.openTime}
                </Text>
              </View>
            </View>

            <View style={[styles.modalCloseSection]}>
              <Text style={[styles.modalSectionCloseTitle, { color: '#FFFF' }]}>
                CLOSE
              </Text>
              <View style={styles.modalTimeRow}>
                <Text style={styles.modalTimeLabel}>Close Result Time</Text>
                <Text style={[styles.modalTimeValue, { color: '#FF6B4F' }]}>
                  {selectedGame?.closeTime}
                </Text>
              </View>
              <View style={styles.modalTimeRow}>
                <Text style={styles.modalTimeLabel}>Close BID Last Time</Text>
                <Text style={[styles.modalTimeValue, { color: '#FF6B4F' }]}>
                  {selectedGame?.closeTime}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.modalOkButton, { backgroundColor: '#D70F2F' }]}
              onPress={closeModal}
              activeOpacity={0.9}
            >
              <Text style={styles.modalOkButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {isSidebarOpen && (
        <SidebarMenuScreen
          navigation={navigation}
          onClose={handleSidebarClose}
        />
      )}

      <AnimatedSidebar
        visible={isSidebarOpen}
        onClose={handleSidebarClose}
        navigation={navigation}
        widthPct={0.84}
        backdropOpacity={0.45}
      />
    </View>
  );
};

export default HomeScreen;
