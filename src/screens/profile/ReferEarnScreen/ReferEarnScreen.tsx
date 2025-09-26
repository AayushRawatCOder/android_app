// src/screens/profile/ReferEarnScreen/ReferEarnScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  Clipboard,
  Alert,
  Image,
} from 'react-native';
import { styles } from './ReferEarnScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../components/common/Button';

const ReferEarnScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const referralCode = 'SATTA2024';

  const handleBack = () => {
    navigation.goBack();
  };

  const handleCopyCode = () => {
    Clipboard.setString(referralCode);
    Alert.alert('Copied!', 'Referral code copied to clipboard');
  };

  const handleShare = async (platform: string) => {
    const message = `Join SANA777 with my referral code ${referralCode} and get ₹100 bonus on first deposit! Download now and start earning.`;

    try {
      await Share.share({
        message: message,
        title: 'Join SANA777 and Earn Money!',
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share at the moment');
    }
  };

  const steps = [
    {
      number: '1',
      title: 'Share Your Code',
      description: 'Send your referral code to friends',
      color: '#D70F2F'
    },
    {
      number: '2',
      title: 'Friend Joins',
      description: 'They sign up using your code',
      color: '#D70F2F'
    },
    {
      number: '3',
      title: 'Earn Rewards',
      description: 'Get ₹100 when they make first deposit',
      color: '#D70F2F'
    }
  ];

  const shareOptions = [
    { name: 'WhatsApp', icon: require('../../../assets/icons/whatsapp1.png'), color: '#25D366', platform: 'whatsapp' },
    { name: 'Telegram', icon: require('../../../assets/icons/telegram1.png'), color: '#0088CC', platform: 'telegram' },
    { name: 'Facebook', icon: require('../../../assets/icons/facebook1.png'), color: '#1877F2', platform: 'facebook' },
    { name: 'More', icon: require('../../../assets/icons/share1.png'), color: '#999', platform: 'more' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.backText}>REFER & EARN</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.giftIcon}>
            <Text style={styles.giftText}>🎁</Text>
          </View>
          <Text style={styles.heroTitle}>Invite Friends & Win Big!</Text>
          <Text style={styles.heroSubtitle}>
            Share your referral code and earn rewards for every friend who joins & deposit
          </Text>
        </View>

        <View style={styles.referralCodeSection}>
          <Text style={styles.codeLabel}>Your Referral Code</Text>
          <View style={styles.codeContainer}>
            <Text style={styles.codeText}>{referralCode}</Text>
            <TouchableOpacity style={styles.copyButton} onPress={handleCopyCode}>
              <Text style={styles.copyIcon}>📄</Text>
              <Text style={styles.copyText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.stepsSection}>
          <Text style={styles.stepsTitle}>How it Works</Text>
          {steps.map((step) => (
            <View key={step.number} style={styles.stepItem}>
              <View style={[styles.stepNumber, { backgroundColor: step.color }]}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.shareSection}>
          <Text style={styles.shareTitle}>Share via</Text>
          <View style={styles.shareOptions}>
            {shareOptions.map((option) => (
              <TouchableOpacity
                key={option.platform}
                style={[styles.shareButton, { backgroundColor: option.color }]}
                onPress={() => handleShare(option.platform)}
              >
                {/* <Text style={styles.shareIcon}>{option.icon}</Text> */}
                <Image source={option.icon} style={{ width: 24, height: 30}} />
                <Text style={styles.shareName}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ReferEarnScreen;