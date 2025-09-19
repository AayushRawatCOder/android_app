// src/screens/auth/SuccessScreen/SuccessScreen.tsx
import React, { useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
} from 'react-native';
import { styles } from './SuccessScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

interface SuccessScreenProps extends NavigationProps {
  route?: {
    params?: {
      type?: 'signup' | 'offline' | 'error';
      message?: string;
    };
  };
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ navigation, route }) => {
  const type = route?.params?.type || 'signup';
  const customMessage = route?.params?.message;

  const getScreenContent = () => {
    switch (type) {
      case 'signup':
        return {
          icon: '🎉',
          title: 'SUCCESS',
          message: customMessage || 'All The Best!',
          buttonText: 'OK',
          backgroundColor: '#4CAF50',
        };
      case 'offline':
        return {
          icon: '📡',
          title: 'OFFLINE',
          message: customMessage || 'No Internet Connection',
          buttonText: 'RETRY',
          backgroundColor: '#FF9800',
        };
      case 'error':
        return {
          icon: '⚠️',
          title: 'ERROR!',
          message: customMessage || 'Something went wrong',
          buttonText: 'TRY AGAIN',
          backgroundColor: '#F44336',
        };
      default:
        return {
          icon: '✅',
          title: 'SUCCESS',
          message: 'Operation completed successfully',
          buttonText: 'OK',
          backgroundColor: '#4CAF50',
        };
    }
  };

  const screenContent = getScreenContent();

  const handleButtonPress = () => {
    if (type === 'offline' || type === 'error') {
      // Retry logic or go back
      navigation.goBack();
    } else {
      // Success - navigate to main app
      navigation.navigate('MainTabs');
    }
  };

  // Auto navigate after 3 seconds for success
  useEffect(() => {
    if (type === 'signup') {
      const timer = setTimeout(() => {
        navigation.navigate('MainTabs');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [type, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.messageContainer}>
          <View style={[styles.iconContainer, { backgroundColor: screenContent.backgroundColor }]}>
            <Text style={styles.icon}>{screenContent.icon}</Text>
          </View>
          <Text style={[styles.title, { color: screenContent.backgroundColor }]}>
            {screenContent.title}
          </Text>
          <Text style={styles.message}>{screenContent.message}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={screenContent.buttonText}
            onPress={handleButtonPress}
            variant="primary"
            size="large"
            style={{ backgroundColor: screenContent.backgroundColor }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SuccessScreen;