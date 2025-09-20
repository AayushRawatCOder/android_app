// src/screens/history/HistoryScreen/BidsMainScreen.tsx - Production Version
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { styles } from './BidsMainScreen.styles';
import { NavigationProps } from '../../../types';

const BidsMainScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('bid');

  const bidCategories = [
    {
      id: 'bidHistory',
      title: 'Bid History',
      subtitle: 'Review your market bids with full details in one place',
      icon: '🏆',
      backgroundColor: '#E91E63',
      screen: 'BidHistory'
    },
    {
      id: 'starlineHistory',
      title: 'Starline History',
      subtitle: 'Review your market bids with full details in one place',
      icon: '⭐',
      backgroundColor: '#E91E63',
      screen: 'StarlineBidHistory'
    },
    {
      id: 'jackpotHistory',
      title: 'Jackpot History',
      subtitle: 'Review your market bids with full details in one place',
      icon: '🎰',
      backgroundColor: '#E91E63',
      screen: 'JackpotBidHistory'
    },
    {
      id: 'digitOneHistory',
      title: 'Digit One History',
      subtitle: 'Review your market bids with full details in one place',
      icon: '🔢',
      backgroundColor: '#E91E63',
      screen: 'DigitOneBidHistory'
    },
  ];

  const resultCategories = [
    {
      id: 'marketResult',
      title: 'Market Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: '🏆',
      backgroundColor: '#E91E63',
      screen: 'MarketResultHistory'
    },
    {
      id: 'starlineResult',
      title: 'Starline Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: '⭐',
      backgroundColor: '#E91E63',
      screen: 'StarlineResultHistory'
    },
    {
      id: 'jackpotResult',
      title: 'Jackpot Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: '🎰',
      backgroundColor: '#E91E63',
      screen: 'JackpotResultHistory'
    },
    {
      id: 'digitOneResult',
      title: 'Digit One Result History',
      subtitle: 'Review your market result with full details in one place',
      icon: '🔢',
      backgroundColor: '#E91E63',
      screen: 'DigitOneResultHistory'
    },
  ];

  const handleCategoryPress = (category: any) => {
    if (!navigation) return;

    if (category.screen === 'BidHistory') {
      navigation.navigate('BidHistory');
    } else {
      // For other categories, you can create similar screens later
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
        <Text style={styles.categoryIconText}>{category.icon}</Text>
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
      <StatusBar backgroundColor="#E91E63" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerIcon}>
            <Text style={styles.headerIconText}>📊</Text>
          </View>
          <Text style={styles.headerTitle}>MY BID</Text>
        </View>
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceIcon}>₹</Text>
          <Text style={styles.balanceText}>100.0</Text>
        </View>
      </View>

      {/* Tab Navigation */}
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

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesContainer}>
          {activeTab === 'bid'
            ? bidCategories.map(renderCategoryCard)
            : resultCategories.map(renderCategoryCard)
          }
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BidsMainScreen;