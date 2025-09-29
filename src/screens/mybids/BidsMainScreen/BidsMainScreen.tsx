import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { styles } from './BidsMainScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedSidebar from '../../profile/SidebarMenuScreen/AnimatedSidebar';
import SidebarMenuScreen from '../../profile/SidebarMenuScreen';
import appsIcon from '../../../assets/icons/fi-rr-apps.png';
import gavelIcon from '../../../assets/icons/gavel-svgrepo1.png';
import starIcon from '../../../assets/icons/thinsmooth.png';
import digitOneIcon from '../../../assets/icons/digitox-svgrepo.png';
import jackpotIcon from '../../../assets/icons/Vector.png';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

const BidsMainScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('bid');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const bidCategories = [
    {
      id: 'bidHistory',
      title: 'Bid History',
      subtitle: 'Review your market bids with full details in one place',
      icon: gavelIcon,
      backgroundColor: '#D32F2F',
      screen: 'BidHistoryScreen',
    },
    {
      id: 'starlineHistory',
      title: 'Starline History',
      subtitle: 'Review your market bids with full details in one place',
      icon: starIcon,
      backgroundColor: '#D32F2F',
      screen: 'StarlineResultHistory',
    },
    {
      id: 'jackpotHistory',
      title: 'Jackpot History',
      subtitle: 'Review your market bids with full details in one place',
      icon: jackpotIcon,
      backgroundColor: '#D32F2F',
      screen: 'JackpotResultHistory',
    },
    {
      id: 'digitOneHistory',
      title: 'Digit One History',
      subtitle: 'Review your market bids with full details in one place',
      icon: digitOneIcon,
      backgroundColor: '#D32F2F',
      screen: 'DigitOneResultHistory',
    },
  ];

  const resultCategories = [
    {
      id: 'marketResult',
      title: 'Market Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: gavelIcon,
      backgroundColor: '#D32F2F',
      screen: 'MarketResultHistory',
    },
    {
      id: 'starlineResult',
      title: 'Starline Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: starIcon,
      backgroundColor: '#D32F2F',
      screen: 'StarlineResultHistory',
    },
    {
      id: 'jackpotResult',
      title: 'Jackpot Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: jackpotIcon,
      backgroundColor: '#D32F2F',
      screen: 'JackpotResultHistory',
    },
    {
      id: 'digitOneResult',
      title: 'Digit One Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: digitOneIcon,
      backgroundColor: '#D32F2F',
      screen: 'DigitOneResultHistory',
    },
  ];

  const handleCategoryPress = (category: any) => {
    if (!navigation) return;
    if (category.screen) {
      navigation.navigate(category.screen, {
        id: category.id,
        title: category.title,
        subtitle: category.subtitle,
        icon: category.icon,
        backgroundColor: category.backgroundColor,
      });
    } else {
      console.log('Navigate to:', category.screen, '- Coming soon');
    }
  };

  const renderCategoryCard = (category: any) => (
    <TouchableOpacity
      key={category.id}
      style={styles.categoryCard}
      onPress={() => handleCategoryPress(category)}
    >
      <View style={[styles.categoryIcon, { backgroundColor: category.backgroundColor }]}>
        <Image source={category.icon} style={styles.cardImage} />
      </View>
      <View style={styles.categoryContent}>
        <Text style={styles.categoryTitle}>{category.title}</Text>
        <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
      </View>
      <View style={styles.arrowContainer}>
        <Text style={styles.arrowIcon}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#D32F2F" barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.headerIcon} onPress={handleMenuToggle}>
            <Image source={appsIcon} style={styles.illusImage} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>MY BID</Text>
        </View>
        <View style={styles.balanceContainer}>
          <Image source={WalletIcon} style={styles.illusImage2} />
          <Text style={styles.balanceIcon}>₹</Text>
          <Text style={styles.balanceText}>100.0</Text>
        </View>
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'bid' && styles.activeTab]}
          onPress={() => setActiveTab('bid')}
        >
          <Text style={[styles.tabText, activeTab === 'bid' && styles.activeTabText]}>
            Bid History
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'result' && styles.activeTab]}
          onPress={() => setActiveTab('result')}
        >
          <Text style={[styles.tabText, activeTab === 'result' && styles.activeTabText]}>
            Result History
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesContainer}>
          {activeTab === 'bid'
            ? bidCategories.map(renderCategoryCard)
            : resultCategories.map(renderCategoryCard)}
        </View>
      </ScrollView>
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
    </SafeAreaView>
  );
};

export default BidsMainScreen;