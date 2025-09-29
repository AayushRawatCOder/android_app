import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Image,
} from 'react-native';
import { styles } from './VIPRewardsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import historyIcon from '../../../assets/icons/clock.arrow.circlepath.png';
import ThankyouImage from '../../../assets/images/Work-Collaboration-3--Streamline-Brooklyn.png'
import LinearGradient from 'react-native-linear-gradient';
import backarrow from '../../../assets/icons/backarrow.png'
const VIPRewardsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  const vipRewards = [
    {
      title: 'VIP Cashback',
      subtitle: 'On 5 Lac deposit more on week',
      percentage: '20%',
      amount: 'Min ₹5000',
      frequency: 'Weekly',
      badge: 'PREMIUM',
      colors: ['#6366F1', '#8B5CF6'],
      icon: 'ⓥ'
    },
    {
      title: 'Diamond Cashback',
      subtitle: 'On 1 Lac deposit more on week',
      percentage: '10%',
      amount: 'Min ₹3000',
      frequency: 'Weekly',
      badge: 'LIMITED',
      colors: ['#FECA57', '#FF9FF3'],
      icon: '◊'
    },
    {
      title: 'Platinum Cashback',
      subtitle: 'On 50K deposit more on week',
      percentage: '5%',
      amount: 'Min ₹2000',
      frequency: 'Weekly',
      badge: 'LIMITED',
      colors: ['#FECA57', '#FF9FF3'],
      icon: '◊'
    },
    {
      title: 'Gold Cashback',
      subtitle: 'On 20K deposit more on week',
      percentage: '3%',
      amount: 'Min ₹1000',
      frequency: 'Weekly',
      badge: 'LIMITED',
      colors: ['#FECA57', '#FF9FF3'],
      icon: '◊'
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleDepositNow = () => {
    navigation.navigate('MainTabs', { 
      screen: 'Passbook',
    } as never); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>VIP REWARDS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.vipBadge}>
            <Text style={styles.vipBadgeText}>VIP</Text>
          </View>
          <View style={styles.vipHeader}>
            <Text style={styles.vipTitle}>VIP Exclusive</Text>
            <Text style={styles.vipSubtitle}>Premium rewards for VIP members</Text>
            <View style={styles.vipButtons}>
              <TouchableOpacity style={styles.levelButton}>
                <Text style={styles.levelButtonText}>Level 1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.premiumButton}>
                <Text style={styles.premiumButtonText}>Premium</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.vipOnly}>
            <Text style={styles.vipOnlyText}>VIP</Text>
            <Text style={styles.onlyText}>ONLY</Text>
          </View>
        </View>

        <View style={styles.exclusiveHeader}>
          <Text style={styles.exclusiveTitle}>Exclusive Rewards</Text>
          <Image source={historyIcon} style={styles.timerIcon}/>
        </View>

        {vipRewards.map((reward, index) => (
          <LinearGradient
            key={index}
            colors={reward.colors}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={[
              styles.rewardCard,
              index === 0 ? styles.vipCard : styles.limitedCard,
            ]}
          >
            <View style={styles.cardBadge}>
              <Text style={styles.cardBadgeText}>{reward.badge}</Text>
            </View>
            
            <View style={styles.cardContent}>
              <View style={styles.cardLeft}>
                <Text style={styles.cardIcon}>{reward.icon}</Text>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{reward.title}</Text>
                  <Text style={styles.cardSubtitle}>{reward.subtitle}</Text>
                  <View style={styles.cardTags}>
                    <Text style={styles.cardTag}>{reward.amount}</Text>
                    <Text style={styles.cardTag}>{reward.frequency}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.cardRight}>
                <Text style={styles.cardPercentage}>{reward.percentage}</Text>
                <TouchableOpacity style={styles.cardButton} onPress={handleDepositNow}>
                  <Text style={styles.cardButtonText}>Deposit Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        ))}

        <View style={styles.termsSection}>
          <Text style={styles.termsTitle}>VIP Terms & Conditions</Text>
          <Text style={styles.termItem}>• VIP status is based on monthly activity</Text>
          <Text style={styles.termItem}>• Minimum deposit required for VIP benefits</Text>
          <Text style={styles.termItem}>• VIP rewards expire after 1 week</Text>
          <Text style={styles.termItem}>• Management reserves right to modify VIP terms</Text>
        </View>
      </ScrollView>

      <Modal
        visible={showThankYouModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowThankYouModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.thankYouModal}>
            <View style={styles.thankYouIcon}>
              <Image source={ThankyouImage} style={styles.heartIcon}/>
            </View>
            <Text style={styles.thankYouTitle}>Thank You!</Text>
            <Text style={styles.thankYouSubTitle}>Feedback submitted Successfully.</Text>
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