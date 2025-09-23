// src/screens/profile/VIPRewardsScreen/VIPRewardsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { styles } from './VIPRewardsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const VIPRewardsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  const vipTiers = [
    {
      level: 'VIP Bronze',
      color: '#CD7F32',
      rewards: [
        { type: 'Weekly Cashback', percentage: '5%', description: 'Get 5% weekly cashback on all your losses' },
        { type: 'Birthday Bonus', percentage: '10%', description: 'Special 10% bonus on your birthday' },
        { type: 'Reload Bonus', percentage: '15%', description: '15% reload bonus every week' }
      ]
    },
    {
      level: 'VIP Silver',
      color: '#C0C0C0',
      rewards: [
        { type: 'Weekly Cashback', percentage: '10%', description: 'Get 10% weekly cashback on all your losses' },
        { type: 'Birthday Bonus', percentage: '20%', description: 'Special 20% bonus on your birthday' },
        { type: 'Reload Bonus', percentage: '25%', description: '25% reload bonus every week' }
      ]
    },
    {
      level: 'VIP Gold',
      color: '#FFD700',
      rewards: [
        { type: 'Weekly Cashback', percentage: '15%', description: 'Get 15% weekly cashback on all your losses' },
        { type: 'Birthday Bonus', percentage: '30%', description: 'Special 30% bonus on your birthday' },
        { type: 'Personal Manager', percentage: '100%', description: 'Dedicated personal account manager' }
      ]
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleClaimReward = () => {
    setShowThankYouModal(true);
  };

  const renderVIPTier = (tier: any, index: number) => (
    <View key={index} style={styles.tierCard}>
      <View style={[styles.tierHeader, { backgroundColor: tier.color }]}>
        <Text style={styles.tierTitle}>{tier.level}</Text>
        <View style={styles.vipBadge}>
          <Text style={styles.vipText}>VIP</Text>
        </View>
      </View>

      <View style={styles.tierContent}>
        <Text style={styles.exclusiveTitle}>Exclusive Rewards</Text>
        <View style={styles.timerContainer}>
          <Text style={styles.timerIcon}>⏰</Text>
        </View>

        {tier.rewards.map((reward: any, idx: number) => (
          <View key={idx} style={styles.rewardItem}>
            <View style={[styles.rewardBadge, { backgroundColor: tier.color }]}>
              <Text style={styles.rewardPercentage}>{reward.percentage}</Text>
            </View>
            <View style={styles.rewardDetails}>
              <Text style={styles.rewardType}>{reward.type}</Text>
              <Text style={styles.rewardDescription}>{reward.description}</Text>
            </View>
          </View>
        ))}

        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>Amount: ₹5000.0</Text>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreText}>Explore</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>VIP REWARDS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>VIP Exclusive</Text>
        {vipTiers.map(renderVIPTier)}

        <View style={styles.termsSection}>
          <Text style={styles.termsTitle}>VIP Terms & Conditions</Text>
          <Text style={styles.termItem}>• VIP status is based on monthly activity</Text>
          <Text style={styles.termItem}>• Minimum deposit required for VIP benefits</Text>
          <Text style={styles.termItem}>• VIP benefits are subject to terms and conditions</Text>
          <Text style={styles.termItem}>• Management reserves right to modify VIP offers</Text>
        </View>
      </ScrollView>

      {/* Thank You Modal */}
      <Modal
        visible={showThankYouModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowThankYouModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.thankYouModal}>
            <View style={styles.thankYouIcon}>
              <Text style={styles.heartIcon}>❤️</Text>
            </View>
            <Text style={styles.thankYouTitle}>Thank You!</Text>
            <View style={styles.modalActions}>
              <Button
                title="OK"
                onPress={() => setShowThankYouModal(false)}
                variant="primary"
                size="medium"
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default VIPRewardsScreen;