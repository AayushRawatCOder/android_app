import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ImageBackground,
  Image,
} from 'react-native';
import { styles } from './OffersScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../components/common/Button';

const OffersScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('All Offers');

  const tabs = ['All Offers', 'Bonus', 'Cashback'];

  const offers = [
    {
      id: '1',
      type: 'First Deposit Bonus',
      percentage: '100%',
      description: 'Get 100% match bonus',
      minAmount: 'Min ₹1',
      maxAmount: 'Max ₹5,000',
      color: '#4CAF50',
      bgColor: '#E8F5E8',
      status: 'NEW',
      claimed: false
    },
    {
      id: '2',
      type: 'Welcome Bonus',
      percentage: '100%',
      description: 'Get 100% bonus on first deposit',
      minAmount: 'Min ₹1',
      maxAmount: 'Max ₹5000',
      color: '#FF5722',
      bgColor: '#FFE8E1',
      status: 'HOT',
      claimed: false
    },
    {
      id: '3',
      type: 'Refer & Earn',
      percentage: '10%',
      description: 'Earn 10% for first Deposit every person.',
      minAmount: 'Min ₹100',
      maxAmount: 'Max ₹5000',
      color: '#2196F3',
      bgColor: '#E3F2FD',
      status: 'NEW',
      claimed: false
    }
  ];

  const claimedOffers = [
    {
      id: '4',
      type: 'First Deposit Bonus',
      percentage: '100%',
      amount: '₹100.0',
      description: 'Get 100% match bonus',
      date: '19/06/2026',
      transactionType: 'Referral Type: Bonus Credit',
      status: 'Claimed'
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleClaimOffer = (offerId: string) => {
    Alert.alert('Offer Claimed', 'Congratulations! You have successfully claimed this offer.');
  };

  const handleViewOffer = (offerId: string) => {
    Alert.alert('Offer Details', 'View detailed terms and conditions for this offer.');
  };

  const renderOfferCard = (offer: any) => (
    <View key={offer.id} style={[styles.offerCard, { backgroundColor: offer.bgColor }]}>
      <View style={styles.offerHeader}>
        <View style={styles.offerHeaderLeft}>
          <Text style={[styles.offerType, { color: offer.color }]}>{offer.type}</Text>
          <View style={[styles.statusBadge, { backgroundColor: offer.color }]}>
            <Text style={styles.statusText}>{offer.status}</Text>
          </View>
        </View>
        <View style={styles.percentageContainer}>
          <Text style={[styles.offerPercentage, { color: offer.color }]}>{offer.percentage}</Text>
        </View>
      </View>

      <View style={styles.offerContent}>
        <Text style={styles.offerDescription}>{offer.description}</Text>
        
        <View style={styles.offerDetails}>
          <Text style={styles.offerAmount}>{offer.minAmount}</Text>
          <Text style={styles.offerAmount}>{offer.maxAmount}</Text>
        </View>

        <View style={styles.offerActions}>
          <TouchableOpacity 
            style={[styles.claimButton, { backgroundColor: offer.color }]}
            onPress={() => handleClaimOffer(offer.id)}
          >
            <Text style={styles.claimButtonText}>Claimed</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderClaimedOfferCard = (offer: any) => (
    <View key={offer.id} style={styles.claimedOfferCard}>
      <View style={styles.claimedHeader}>
        <Text style={styles.claimedDate}>{offer.date}</Text>
        <View style={styles.claimedBadge}>
          <Text style={styles.claimedText}>Claimed</Text>
        </View>
      </View>

      <Text style={styles.claimedAmount}>{offer.amount}</Text>
      <Text style={styles.claimedTransaction}>{offer.transactionType}</Text>

      <View style={styles.claimedActions}>
        <TouchableOpacity style={styles.expiredButton}>
          <Text style={styles.expiredText}>Expired</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with gradient background */}
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <View style={styles.headerLeft}>
              <View style={styles.iconContainer}>
                <Text style={styles.backIcon}>←</Text>
              </View>
              <Text style={styles.headerTitle}>OFFERS</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationIcon}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Banner Section */}
      <View>
        {/* <ImageBackground 
          style={styles.banner}
          imageStyle={styles.bannerImage}
        >
          <View style={styles.bannerContent}>
            <View style={styles.bannerLeft}>
              <View style={styles.giftIcon}>
                <Text style={styles.giftEmoji}>🎁</Text>
              </View>
              <View style={styles.bannerTextContainer}>
                <Text style={styles.bannerText}>Complete Download offers 🎉</Text>
                <Text style={styles.bannerSubtext}>Earn Money Daily</Text>
              </View>
            </View>
            <View style={styles.bannerRight}>
              <View style={styles.coinsContainer}>
                <Text style={styles.coinEmoji}>🪙</Text>
                <Text style={styles.coinEmoji}>🪙</Text>
                <Text style={styles.coinEmoji}>🪙</Text>
              </View>
            </View>
          </View>
        </ImageBackground> */}
        <Image
      source={require('../../../assets/images/offer.png')} // **<-- Update the path to your offer.png file**
      style={styles.headerImage}
      resizeMode="cover" // Use 'cover' to fill the area, or 'contain' to show the whole image
    />
      </View>

      {/* Tabs Section */}
      <View style={styles.tabsContainer}>
        <View style={styles.tabsWrapper}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.activeTab]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.timerIcon}>
          <Text style={styles.timerText}>⏰</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Offers</Text>
        
        <View style={styles.offersContainer}>
          {offers.map(renderOfferCard)}
        </View>

        <Text style={styles.sectionTitle}>More Offers</Text>
        <View style={styles.moreOffersSection}>
          <View style={styles.vipSection}>
            <Text style={styles.vipIcon}>🏆</Text>
            <View style={styles.vipContent}>
              <Text style={styles.vipTitle}>VIP Rewards</Text>
              <Text style={styles.vipDescription}>Exclusive rewards for VIP members</Text>
            </View>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}>View</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.audioSection}>
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>▶️</Text>
            </View>
            <Text style={styles.audioText}>Click here to Listen</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Terms & Conditions</Text>
        <View style={styles.termsSection}>
          <Text style={styles.termItem}>• All offers are subject to terms and conditions</Text>
          <Text style={styles.termItem}>• Minimum deposit required for bonus offers</Text>
          <Text style={styles.termItem}>• Offers valid for limited time only</Text>
          <Text style={styles.termItem}>• Management reserves the right to modify offers</Text>
        </View>

        {/* Show claimed offers for user's reference */}
        <Text style={styles.sectionTitle}>Your Claimed Offers</Text>
        {claimedOffers.map(renderClaimedOfferCard)}
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default OffersScreen;