// src/components/common/SidebarMenu/SidebarMenu.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { styles } from './SidebarMenu.styles';
import { NavigationProps } from '../../../types';

interface SidebarMenuProps extends NavigationProps {
  isVisible: boolean;
  onClose: () => void;
}

const SidebarMenu: React.FC<SidebarMenuProps> = ({ isVisible, onClose, navigation }) => {
  const [darkMode, setDarkMode] = React.useState(false);

  const menuItems = [
    {
      id: 'reminder',
      title: 'Set Reminder',
      icon: '⏰',
      color: '#4A90E2',
      onPress: () => handleMenuPress('reminder')
    },
    {
      id: 'howToPlay',
      title: 'How to play',
      icon: '❓',
      color: '#4A90E2',
      onPress: () => handleMenuPress('howToPlay')
    },
    {
      id: 'charts',
      title: 'Charts',
      icon: '📊',
      color: '#4A90E2',
      onPress: () => handleMenuPress('charts')
    },
    {
      id: 'gameRate',
      title: 'Game Rate',
      icon: '💰',
      color: '#4A90E2',
      onPress: () => handleMenuPress('gameRate')
    },
    {
      id: 'feedback',
      title: 'Feedback',
      icon: '👍',
      color: '#4A90E2',
      onPress: () => handleMenuPress('feedback')
    },
    {
      id: 'changeMPIN',
      title: 'Change MPIN',
      icon: '🔐',
      color: '#4A90E2',
      onPress: () => handleChangeMPIN()
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: '🌐',
      color: '#4A90E2',
      onPress: () => handleMenuPress('languages')
    },
    {
      id: 'offers',
      title: 'Offers',
      icon: '🎁',
      color: '#4A90E2',
      onPress: () => handleMenuPress('offers')
    },
    {
      id: 'terms',
      title: 'Terms & Conditions',
      icon: '📄',
      color: '#4A90E2',
      onPress: () => handleMenuPress('terms')
    },
    {
      id: 'about',
      title: 'About',
      icon: '🔗',
      color: '#4A90E2',
      onPress: () => handleMenuPress('about')
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: '⚙️',
      color: '#4A90E2',
      onPress: () => handleMenuPress('settings')
    },
    {
      id: 'share',
      title: 'Share Application',
      icon: '📤',
      color: '#4A90E2',
      onPress: () => handleShare()
    },
    {
      id: 'logout',
      title: 'Log Out',
      icon: '🚪',
      color: '#4A90E2',
      onPress: () => handleLogout()
    },
  ];

  const handleMenuPress = (menuId: string) => {
    onClose();

    switch (menuId) {
      case 'reminder':
        Alert.alert('Set Reminder', 'Reminder functionality coming soon');
        break;
      case 'howToPlay':
        Alert.alert('How to Play', 'Game instructions coming soon');
        break;
      case 'charts':
        Alert.alert('Charts', 'Charts functionality coming soon');
        break;
      case 'gameRate':
        Alert.alert('Game Rate', 'Game rates information coming soon');
        break;
      case 'feedback':
        Alert.alert('Feedback', 'Feedback form coming soon');
        break;
      case 'languages':
        Alert.alert('Languages', 'Language selection coming soon');
        break;
      case 'offers':
        Alert.alert('Offers', 'Special offers coming soon');
        break;
      case 'terms':
        Alert.alert('Terms & Conditions', 'Terms and conditions coming soon');
        break;
      case 'about':
        Alert.alert('About', 'About SANA777 coming soon');
        break;
      case 'settings':
        Alert.alert('Settings', 'Settings page coming soon');
        break;
      default:
        break;
    }
  };

  const handleChangeMPIN = () => {
    onClose();
    navigation.navigate('ChangeMPIN');
  };

  const handleShare = () => {
    onClose();
    Alert.alert('Share App', 'Share functionality coming soon');
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            onClose();
            navigation.navigate('Landing');
          }
        }
      ]
    );
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backdrop}
          onPress={onClose}
        />

        <View style={styles.sidebar}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>

              <View style={styles.profileSection}>
                <View style={styles.profileAvatar}>
                  <Text style={styles.profileAvatarText}>👤</Text>
                </View>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>@Karan</Text>
                  <Text style={styles.profilePhone}>+91 9876543210</Text>
                </View>
              </View>
            </View>

            {/* Menu Items */}
            <View style={styles.menuContainer}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  onPress={item.onPress}
                >
                  <View style={styles.menuItemLeft}>
                    <Text style={[styles.menuIcon, { color: item.color }]}>
                      {item.icon}
                    </Text>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                  </View>
                </TouchableOpacity>
              ))}

              {/* Dark Mode Toggle */}
              <View style={styles.menuItem}>
                <View style={styles.menuItemLeft}>
                  <Text style={[styles.menuIcon, { color: '#4A90E2' }]}>🌙</Text>
                  <Text style={styles.menuTitle}>Dark mode</Text>
                </View>
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: '#E0E0E0', true: '#E91E63' }}
                  thumbColor={darkMode ? '#FFFFFF' : '#FFFFFF'}
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default SidebarMenu;