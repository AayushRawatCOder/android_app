import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { styles } from './OffersScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../components/common/Button';
import LinearGradient from 'react-native-linear-gradient';
import AnimatedSidebar from '../../profile/SidebarMenuScreen/AnimatedSidebar';
import SidebarMenuScreen from '../../profile/SidebarMenuScreen';
import historyIcon from '../../../assets/icons/clock.arrow.circlepath.png';
import bellIcon from '../../../assets/icons/icon _bell_ (1).png';
import appsIcon from '../../../assets/icons/fi-rr-apps.png';
import info from '../../../assets/icons/fi-rr-info (1).png';

const OffersScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('All Offers');
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [offersState, setOffersState] = useState([
    {
      id: '1',
      type: 'First Deposit Bonus',
      percentage: '100%',
      description: 'Get 100% match bonus',
      minAmount: 'Min: ₹1',
      maxAmount: 'Max: ₹5,000',
      color: '#16A34A',
      bgColor: ['#16A34A', '#4ADE80'],
      status: 'NEW',
      statusColor: 'rgba(255, 255, 255, 0.25)',
      claimed: false,
      detailedDescription: 'Sign up and make your first-ever deposit.\nDeposit amount must be between ₹1 and ₹5000.\nYou receive 100% bonus instantly (e.g., deposit ₹2,000 and get ₹2,000 bonus).\nBonus can be used as per platform terms (e.g., gameplay, wagering).\nAvailable only once per user and for a limited time.'
    },
    {
      id: '2',
      type: 'Welcome Bonus',
      percentage: '100%',
      description: 'Get 100% bonus on first deposit',
      minAmount: 'Min: ₹1',
      maxAmount: 'Max: ₹5,000',
      color: '#EE5A24',
      bgColor: ['#EE5A24', '#FF6B6B'],
      status: 'HOT',
      statusColor: '#FCD34D',
      claimed: false,
      detailedDescription: 'Sign up as a new user.\nMake your first deposit between ₹1 and ₹5,000.\nGet Up to 100% bonus added to your account.\nBonus is credited immediately after your deposit.\nThis offer is valid only per user and only on the first deposit.'
    },
    {
      id: '3',
      type: 'Refer & Earn',
      percentage: '10%',
      description: 'Earn 10% for first Deposit every person.',
      minAmount: 'Per Friend',
      maxAmount: 'No Limit',
      color: '#0ABDE3',
      bgColor: ['#0ABDE3', '#48DBFB'],
      status: 'NEW',
      statusColor: 'rgba(255, 255, 255, 0.25)',
      claimed: false,
      detailedDescription: 'Share your unique referral link with friends.\nWhen they sign up and make their first deposit, you get 10% of that amount.\n(e.g., if they deposit ₹5,000, you get ₹500)\nThere\'s no limit to how many people you can refer.\nYour bonus is credited once their first deposit is successful.\nBoth you and your friend benefit - win-win!'
    }
  ]);

  const [claimedOffersState, setClaimedOffersState] = useState([
    {
      id: '4',
      type: 'First Deposit Bonus',
      percentage: '100%',
      amount: '₹100.0',
      description: 'Get 100% match bonus',
      date: '19/06/2025',
      transactionType: 'Transaction Type: Bonus Credit',
      status: 'EXPIRED',
      statusColor: 'rgba(255, 255, 255, 0.25)',
      bgColor: ['#22C55E', '#4ADE80'],
      minAmount: 'Min: ₹1',
      maxAmount: 'Max: ₹5,000',
      buttonText: 'Claimed',
      buttonBg: 'rgba(255, 255, 255, 0.3)'
    },
    {
      id: '5',
      type: 'Welcome Bonus',
      percentage: '100%',
      amount: '',
      description: 'Get 100% bonus on first deposit',
      date: '19/06/2025',
      transactionType: 'Transaction Type: Bonus Expired',
      status: 'EXPIRED',
      statusColor: '#FCD34D',
      bgColor: ['#EF4444', '#F87171'],
      minAmount: 'Min: ₹1',
      maxAmount: 'Max: ₹5,000',
      buttonText: 'Expired',
      buttonBg: 'rgba(255, 255, 255, 0.3)'
    }
  ]);

  const tabs = ['All Offers', 'Bonus', 'Cashback'];

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleClaimOffer = (offer: any) => {
    setSelectedOffer(offer);
  };

  const handlenotificationclick = () => {
    navigation.navigate('NotificationsScreen');
  };

  const handleOk = () => {
    if (selectedOffer) {
      setOffersState(prev => prev.map(o => o.id === selectedOffer.id ? { ...o, claimed: true } : o));
      setClaimedOffersState(prev => [...prev, {
        id: selectedOffer.id,
        type: selectedOffer.type,
        percentage: selectedOffer.percentage,
        amount: '₹100.0',
        description: selectedOffer.description,
        date: '27/09/2025',
        transactionType: selectedOffer.type.includes('Refer') ? 'Transaction Type: Bonus Credit' : 'Transaction Type: Bonus Credit',
        status: 'EXPIRED',
        statusColor: 'rgba(255, 255, 255, 0.25)',
        bgColor: selectedOffer.bgColor,
        minAmount: selectedOffer.minAmount,
        maxAmount: selectedOffer.maxAmount,
        buttonText: 'Claimed',
        buttonBg: 'rgba(255, 255, 255, 0.3)'
      }]);
    }
    setSelectedOffer(null);
  };

  const renderOfferCard = (offer: any) => (
    <View key={offer.id} style={styles.offerCardWrapper}>
      <View style={[styles.statusBadge, { 
        backgroundColor: offer.statusColor || '#FFFFFF',
      }]}>
        <Text style={[styles.statusText, { color: offer.textColor || '#333333' }]}>
          {offer.status}
        </Text>
      </View>
      <LinearGradient
        colors={offer.bgColor}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.offerCard}
      >
        <View style={styles.percentageContainer}>
          <Text style={styles.offerPercentage}>{offer.percentage}</Text>
        </View>
        
        <View style={styles.offerHeader}>
          <View style={styles.offerHeaderLeft}>
            <View style={styles.infoIcon}>
              <Image source={info} style={styles.infoIconText}/>
            </View>
            <Text style={styles.offerType}>{offer.type}</Text>
          </View>
        </View>

        <View style={styles.offerContent}>
          <Text style={styles.offerDescription}>{offer.description}</Text>
          <View style={styles.offerDetails}>
            <View style={styles.amountButton}>
              <Text style={styles.amountText}>{offer.minAmount}</Text>
            </View>
            <View style={styles.amountButton}>
              <Text style={styles.amountText}>{offer.maxAmount}</Text>
            </View>
            <View style={styles.offerActions}>
              <TouchableOpacity
                style={[styles.claimButton, { 
                  backgroundColor: offer.claimed ? 'rgba(255, 255, 255, 0.3)' : 
                                   offer.color === '#16A34A' ? '#FFFFFF' : 
                                   offer.color === '#EE5A24' ? '#FFFFFF' : 
                                   '#FFFFFF'
                }]}
                onPress={() => handleClaimOffer(offer)}
                disabled={offer.claimed}
              >
                <Text style={[styles.claimButtonText, { 
                  color: offer.claimed ? '#FFFFFF' : 
                         offer.color === '#16A34A' ? '#16A34A' : 
                         offer.color === '#EE5A24' ? '#EE5A24' : 
                         '#0ABDE3'
                }]}>
                  {offer.claimed ? 'Claimed' : offer.type === 'Refer & Earn' ? 'Refer Now' : 'Claim Now'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleMenuToggle}>
            <View style={styles.headerLeft}>
              <View style={styles.iconContainer}>
                <Image source={appsIcon} style={styles.backIcon}/>
              </View>
              <Text style={styles.headerTitle}>OFFERS</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationIcon} onPress={handlenotificationclick}>
            <Image source={bellIcon} style={styles.bellIcon} />
          </TouchableOpacity>
        </View>
      </View>
      <View>
        <Image
          source={require('../../../assets/images/offer.png')}
          style={styles.headerImage}
          resizeMode="cover"
        />
      </View>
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
          <Image source={historyIcon} style={styles.timerText} />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Offers</Text>
        <View style={styles.offersContainer}>{offersState.map(renderOfferCard)}</View>
        <Text style={styles.sectionTitle}>More Offers</Text>
        <View style={styles.moreOffersSection}>
          <View style={styles.vipSection}>
            <Text style={styles.vipIcon}>🏆</Text>
            <View style={styles.vipContent}>
              <Text style={styles.vipTitle}>VIP Rewards</Text>
              <Text style={styles.vipDescription}>Exclusive rewards for VIP members</Text>
            </View>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}
              onPress={() => navigation.navigate('VIPRewardsScreen')}>
                View
              </Text>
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
        <View style={styles.bottomSpacing} />
      </ScrollView>
      <Modal
        visible={!!selectedOffer}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedOffer(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedOffer?.type}</Text>
            </View>
            <View style={styles.modalBody}>
              <Text style={styles.modalDescription}>{selectedOffer?.detailedDescription}</Text>
            </View>
            <TouchableOpacity style={styles.okButton} onPress={handleOk}>
              <Text style={styles.okButtonText}>OK</Text>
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
    </SafeAreaView>
  );
};

export default OffersScreen;