import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './AppHeader.styles';

import appsIcon from '../../../assets/icons/firrapps.png';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
import BellIcon from '../../../assets/icons/icon _bell_.png';
import LogoImage from '../../../assets/images/Logo.png';

type Props = {
  balance?: number;
  navigation?: any;
  showMenuButton?: boolean;
  onMenuPress?: () => void;
};

const AppHeader: React.FC<Props> = ({
  balance = 100,
  navigation,
  showMenuButton = false,
  onMenuPress,
}) => {
  const handleProfilePress = () => navigation?.navigate?.('Profile');
  const handleNotificationPress = () => navigation?.navigate?.('NotificationsScreen');

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.headerContent}>
        <View style={styles.leftSection}>
          {showMenuButton ? (
            <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
              <Image source={appsIcon} style={styles.illusImage} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.dashboardButton} onPress={handleProfilePress}>
              <View style={styles.dashboardGrid}>
                <View style={[styles.gridSquare, { backgroundColor: '#D32F2F' }]} />

                <View style={[styles.gridSquare, { backgroundColor: '#6E6E78' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#6E6E78' }]} />

                <View style={[styles.gridSquare, { backgroundColor: '#D32F2F' }]} />
              </View>
            </TouchableOpacity>
          )}

          <Image source={LogoImage} style={styles.logoImage} resizeMode="contain" />

        </View>

        <View style={styles.rightSection}>
          <View style={styles.balanceContainer}>
            <View style={styles.walletIconContainer}>
              <Image source={WalletIcon} style={styles.illusImage} />
            </View>
            <Text style={styles.balanceText}>₹{balance}</Text>
          </View>

          <TouchableOpacity style={styles.notificationButton} onPress={handleNotificationPress}>
            <Image source={BellIcon} style={styles.illusImage} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.taglineWrap}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.taglineText}>
          Sana777 ” India’s Trusted Matka Platform Trusted by Mil
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default AppHeader;
