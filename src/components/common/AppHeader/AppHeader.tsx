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
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
import BellIcon from '../../../assets/icons/icon _bell_.png';
import LogoImage from '../../../assets/images/Logo.png';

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
                <View style={[styles.gridSquare, { backgroundColor: '#D32F2F' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#757575' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#757575' }]} />
                <View style={[styles.gridSquare, { backgroundColor: '#D32F2F' }]} />
              </View>
            </TouchableOpacity>
          )}
          <Image
            source={LogoImage}
            style={styles.logoImage}
            resizeMode="contain"
          />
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
    </SafeAreaView>
  );
};

export default AppHeader;