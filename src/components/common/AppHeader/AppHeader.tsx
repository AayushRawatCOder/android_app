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
import { SafeAreaView } from 'react-native-safe-area-context';

interface AppHeaderProps {
  balance?: number;
  navigation?: any;
  showMenuButton?: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  balance = 100,
  navigation,
  showMenuButton = false,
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
    if (navigation) {
      navigation.navigate('SidebarMenuScreen');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Status Bar Spacer */}
      <View style={styles.statusBarSpacer} />

      {/* Header Content */}
      <View style={styles.headerContent}>
        {/* Left Side - Dashboard Icon or Menu Button + SANA777 Logo */}
        <View style={styles.leftSection}>
          {showMenuButton ? (
            <TouchableOpacity style={styles.menuButton} onPress={handleProfilePress}>
              <Text style={styles.menuIcon}>☰</Text>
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
    </SafeAreaView>
  );
};

export default AppHeader;