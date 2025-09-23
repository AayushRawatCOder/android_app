// src/screens/profile/EnhancedOffersScreen/EnhancedOffersScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { styles } from './EnhancedOffersScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../components/common/Button';

interface OfferModal {
  type: 'vip_cashback' | 'first_deposit' | 'welcome_bonus' | 'refer_earn';
  visible: boolean;
}

const EnhancedOffersScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('All Offers');
  const [activeModal, setActiveModal] = useState<OfferModal>({
    type: 'vip_cashback',
    visible: false
  });

  const tabs = ['All Offers', 'Bonus', 'Cashback'];

  const handleBack = () => {
    navigation.goBack();
  };

  const showModal = (type: OfferModal['type']) => {
    setActiveModal({ type, visible: true });
  };

  const hideModal = () => {
    setActiveModal(prev => ({ ...prev, visible: false }));
  };

  const renderVIPCashbackModal = () => (
    <Modal
      visible={activeModal.visible && activeModal.type === 'vip_cashback'}
      transparent={true}
      animationType="slide"
      onRequestClose={hideModal}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.vipModal}>
          <View style={styles.vipHeader}>
            <Text style={styles.vipTitle}>VIP Cashback Offer</Text>
          </View>

          <View style={styles.vipContent}>
            <Text style={styles.vipDescription}>
              Get ready to enjoy weekly cashbacks on your playing activity on Sundays.
            </Text>
            <Text style={styles.vipDescription}>
              Your playing is USD qualified so you earn better rewards.
            </Text>
            <Text style={styles.vipDescription}>
              Higher deposits may qualify for higher cashback.
            </Text>
            <Text style={styles.vipDescription}>
              Cashback on your total weekly deposit.
            </Text>
            <Text style={styles.vipDescription}>
              VIP benefits may qualify for higher cashback.
            </Text>
            <Text style={styles.vipDescription}>
              All hours after this week ends.
            </Text>
            <Text style={styles.vipDescription}>
              Promotion bonus and more.
            </Text>
          </View>

          <View style={styles.modalActions}>
            <Button
              title="OK"
              onPress={hideModal}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderFirstDepositModal = () => (
    <Modal
      visible={activeModal.visible && activeModal.type === 'first_deposit'}
      transparent={true}
      animationType="slide"
      onRequestClose={hideModal}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.offerModal}>
          <View style={styles.offerHeader}>
            <Text style={styles.offerTitle}>First Deposit Bonus</Text>
            <View style={styles.newBadge}>
              <Text style={styles.badgeText}>New & Fun</Text>
            </View>
          </View>

          <View style={styles.offerContent}>
            <Text style={styles.offerSubtitle}>Sign up and claim your first ever deposit!</Text>
            <Text style={styles.offerDescription}>
              Deposit amount must be between ₹1 and ₹5000. For every ₹1 deposit you get ₹5,000 bonus (get ₹1.00 bonus).
            </Text>
            <Text style={styles.offerDescription}>
              Special offer for new users only and for a limited time!
            </Text>
            <Text style={styles.offerDescription}>
              Available only once per user and for a limited time.
            </Text>
          </View>

          <View style={styles.modalActions}>
            <Button
              title="OK"
              onPress={hideModal}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderWelcomeBonusModal = () => (
    <Modal
      visible={activeModal.visible && activeModal.type === 'welcome_bonus'}
      transparent={true}
      animationType="slide"
      onRequestClose={hideModal}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.offerModal}>
          <View style={styles.offerHeader}>
            <Text style={styles.offerTitle}>Welcome Bonus</Text>
          </View>

          <View style={styles.offerContent}>
            <Text style={styles.offerSubtitle}>Sign up as a new user</Text>
            <Text style={styles.offerDescription}>
              Make your first deposit between ₹1 and ₹5,000. Get a up to 100% bonus added to your account.
            </Text>
            <Text style={styles.offerDescription}>
              Bonus is credited immediately after your deposit is confirmed by the payment provider. Ensure to first deposit.
            </Text>
          </View>

          <View style={styles.modalActions}>
            <Button
              title="OK"
              onPress={hideModal}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderReferEarnModal = () => (
    <Modal
      visible={activeModal.visible && activeModal.type === 'refer_earn'}
      transparent={true}
      animationType="slide"
      onRequestClose={hideModal}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.offerModal}>
          <View style={styles.offerHeader}>
            <Text style={styles.offerTitle}>Refer & Earn</Text>
          </View>

          <View style={styles.offerContent}>
            <Text style={styles.offerDescription}>
              When they sign up and make their first deposit, you and your friend can get extra bonuses!
            </Text>
            <Text style={styles.offerDescription}>
              There's no limit to how many people you can refer.
            </Text>
            <Text style={styles.offerDescription}>
              When we process a qualified friend that first deposits ₹1, we automatically count this as successful.
            </Text>
          </View>

          <View style={styles.modalActions}>
            <Button
              title="OK"
              onPress={hideModal}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const offers = [
    {
      id: '1',
      type: 'First Deposit Bonus',
      percentage: '100%',
      description: 'Get 100% match bonus',
      minAmount: '₹1',
      maxAmount: 'Max: ₹5,000',
      color: '#4CAF50',
      status: 'NEW',
      modalType: 'first_deposit' as const
    },
    {
      id: '2',
      type: 'Welcome Bonus',
      percentage: '100%',
      description: 'Get 100% bonus on first deposit',
      minAmount: 'Min ₹1',
      maxAmount: 'Max ₹5000',
      color: '#FF5722',
      status: 'HOT',
      modalType: 'welcome_bonus' as const
    },
    {
      id: '3',
      type: 'Refer & Earn',
      percentage: '10%',
      description: 'Earn 10% for first Deposit every person.',
      minAmount: 'Min ₹100',
      maxAmount: 'Max ₹5000',
      color: '#2196F3',
      status: 'NEW',
      modalType: 'refer_earn' as const
    }
  ];

  const renderOfferCard = (offer: any) => (
    <TouchableOpacity
      key={offer.id}
      style={styles.offerCard}
      onPress={() => showModal(offer.modalType)}
    >
      <View style={styles.offerCardHeader}>
        <View style={[styles.statusBadge, { backgroundColor: offer.color }]}>
          <Text style={styles.statusText}>{offer.status}</Text>
        </View>
      </View>

      <View style={styles.offerCardContent}>
        <Text style={styles.offerType}>{offer.type}</Text>
        <Text style={styles.offerPercentage}>{offer.percentage}</Text>
        <Text style={styles.offerDescription}>{offer.description}</Text>

        <View style={styles.offerDetails}>
          <Text style={styles.offerAmount}>{offer.minAmount}</Text>
          <Text style={styles.offerAmount}>{offer.maxAmount}</Text>
        </View>

        <View style={styles.offerActions}>
          <Button
            title="Claim Now"
            onPress={() => showModal(offer.modalType)}
            variant="primary"
            size="small"
          />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>OFFERS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.notificationIcon}>
          <Text style={styles.bellIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bannerContainer}>
        <View style={styles.banner}>
          <Text style={styles.bannerText}>Complete Download offers</Text>
          <Text style={styles.bannerSubtext}>Earn Money Daily</Text>
        </View>
      </View>

      <View style={styles.tabsContainer}>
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

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.offersGrid}>
          {offers.map(renderOfferCard)}
        </View>

        <TouchableOpacity
          style={styles.vipSection}
          onPress={() => showModal('vip_cashback')}
        >
          <Text style={styles.vipIcon}>🏆</Text>
          <View style={styles.vipContent}>
            <Text style={styles.vipTitle}>VIP Cashback Offer</Text>
            <Text style={styles.vipDescription}>Get weekly cashbacks on your playing activity on Sundays.</Text>
          </View>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </ScrollView>

      {renderVIPCashbackModal()}
      {renderFirstDepositModal()}
      {renderWelcomeBonusModal()}
      {renderReferEarnModal()}
    </SafeAreaView>
  );
};

export default EnhancedOffersScreen;