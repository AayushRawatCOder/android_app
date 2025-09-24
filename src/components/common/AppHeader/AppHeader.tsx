// src/components/common/AppHeader/AppHeader.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Platform,
  Image,
} from 'react-native';
import { styles } from './AppHeader.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import appsIcon from '../../../assets/icons/firrapps.png';

interface AppHeaderProps {
  balance?: number;
  navigation?: any;
  showMenuButton?: boolean;
  onMenuPress?: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  balance = 100,
  navigation,
  showMenuButton = false,
  onMenuPress,
}) => {
  const handleProfilePress = () => {
    if (navigation) {
      navigation.navigate('Profile');
    }
  };

  const handleNotificationPress = () => {
    if (navigation) {
      navigation.navigate('NotificationsScreen');
    }
  };

  const handleMenuPress = () => {
    if (onMenuPress) {
      onMenuPress();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.statusBarSpacer} />
      <View style={styles.headerContent}>
        <View style={styles.leftSection}>
          {showMenuButton ? (
            <TouchableOpacity style={styles.menuButton} onPress={handleMenuPress}>
              <Image source={appsIcon} style={styles.illusImage} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.dashboardButton} onPress={handleProfilePress}>
              <View style={styles.dashboardGrid}>
                <View style={[styles.gridSquare, { backgroundColor: '#E91E63' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#666' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#666' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#E91E63' }]} />
              </View>
            </TouchableOpacity>
          )}
          <Text style={styles.logoText}>
            <Text style={styles.sanaText}>SANA</Text>
            <Text style={styles.numberText}>777</Text>
          </Text>
        </View>
        <View style={styles.rightSection}>
          <View style={styles.balanceContainer}>
            <View style={styles.walletIconContainer}>
              <Text style={styles.walletIcon}>💳</Text>
            </View>
            <Text style={styles.balanceText}>₹{balance}</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton} onPress={handleNotificationPress}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AppHeader;