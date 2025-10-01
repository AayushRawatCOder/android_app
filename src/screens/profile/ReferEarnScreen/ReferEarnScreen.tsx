import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Share, Clipboard, Image, Modal } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './ReferEarnScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../components/common/Button';
import AnimatedSidebar from '../../profile/SidebarMenuScreen/AnimatedSidebar';
import SidebarMenuScreen from '../../profile/SidebarMenuScreen';
import appsIcon from '../../../assets/icons/fi-rr-apps.png';
import giftIcon from '../../../assets/icons/gift.fill.png';
import backarrow from '../../../assets/icons/backarrow.png';

const ReferEarnScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCopyModalVisible, setIsCopyModalVisible] = useState(false);
  const referralCode = 'SATTA2024';

  const handleBack = () => {
    navigation.goBack();
  };

  const handleCopyCode = () => {
    Clipboard.setString(referralCode);
    setIsCopyModalVisible(true);
  };

  const handleShare = async (platform: string) => {
    const message = `Join SANA777 with my referral code ${referralCode} and get ₹100 bonus on first deposit! Download now and start earning.`;
    try {
      await Share.share({
        message: message,
        title: 'Join SANA777 and Earn Money!',
      });
    } catch (error) {
      setIsCopyModalVisible(true);
    }
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const steps = [
    {
      number: '1',
      title: 'Share Your Code',
      description: 'Send your referral code to friends',
    },
    {
      number: '2',
      title: 'Friend Joins',
      description: 'They sign up using your code',
    },
    {
      number: '3',
      title: 'Earn Rewards',
      description: 'Get ₹100 when they make first deposit',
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
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={handleMenuToggle}>
            <Image source={appsIcon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>REFER & EARN</Text>
        </View>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.giftIcon}>
            <Image source={giftIcon} style={styles.giftText}/>
          </View>
          <Text style={styles.heroTitle}>Invite Friends & Win Big!</Text>
          <Text style={styles.heroSubtitle}>
            Share your referral code and earn rewards for every friend who joins & deposits
          </Text>
        </View>
        <LinearGradient
          colors={['#D2042D', '#EA5976']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.referralCodeSection}>
          <Text style={styles.codeLabel}>Your Referral Code</Text>
          <View style={styles.codeContainer}>
            <Text style={styles.codeText}>{referralCode}</Text>
            <TouchableOpacity style={styles.copyButton} onPress={handleCopyCode} activeOpacity={0.7}>
              <Text style={styles.copyIcon}>📄</Text>
              <Text style={styles.copyText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        <View style={styles.stepsSection}>
          <Text style={styles.stepsTitle}>How it Works</Text>
          {steps.map((step) => (
            <View key={step.number} style={styles.stepItem}>
              <View style={styles.stepNumber}>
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
                activeOpacity={0.7}
              >
                <Image source={option.icon} style={styles.shareIconImage} />
                <Text style={styles.shareName}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      <Modal
        visible={isCopyModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsCopyModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Referral Code</Text>
            </View>
            <View style={styles.modalBody}>
              <Text style={styles.modalDescription}>
                {isCopyModalVisible ? 'Referral code copied to clipboard!' : 'Unable to share at the moment'}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.okButton}
              onPress={() => setIsCopyModalVisible(false)}
              activeOpacity={0.7}
            >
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

export default ReferEarnScreen;