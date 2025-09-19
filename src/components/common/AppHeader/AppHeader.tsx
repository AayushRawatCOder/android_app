// src/components/common/AppHeader/AppHeader.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { styles } from './AppHeader.styles';

interface AppHeaderProps {
  balance?: number;
  navigation?: any;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  balance = 100,
  navigation,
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

  return (
    <View style={styles.container}>
      {/* Status Bar Spacer */}
      <View style={styles.statusBarSpacer} />

      {/* Header Content */}
      <View style={styles.headerContent}>
        {/* Left Side - Dashboard Icon + SANA777 Logo */}
        <View style={styles.leftSection}>
          <TouchableOpacity style={styles.dashboardButton} onPress={handleProfilePress}>
            <View style={styles.dashboardGrid}>
              <View style={[styles.gridSquare, { backgroundColor: '#E91E63' }]} />
              <View style={[styles.gridSquare, { backgroundColor: '#666' }]} />
              <View style={[styles.gridSquare, { backgroundColor: '#666' }]} />
              <View style={[styles.gridSquare, { backgroundColor: '#E91E63' }]} />
            </View>
          </TouchableOpacity>

          <Text style={styles.logoText}>
            <Text style={styles.sanaText}>SANA</Text>
            <Text style={styles.numberText}>777</Text>
          </Text>
        </View>

        {/* Right Side - Balance and Notification */}
        <View style={styles.rightSection}>
          {/* Balance Display */}
          <View style={styles.balanceContainer}>
            <View style={styles.walletIconContainer}>
              <Text style={styles.walletIcon}>💳</Text>
            </View>
            <Text style={styles.balanceText}>₹{balance}</Text>
          </View>

          {/* Notification Bell */}
          <TouchableOpacity style={styles.notificationButton} onPress={handleNotificationPress}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default AppHeader;