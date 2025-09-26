import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { styles } from './SuccessScreen.styles';
import ThankYouImage from '../../../assets/images/ThankYou.png';
import OfflineImage from '../../../assets/images/signalconnectivity.png';
import ErrorImage from '../../../assets/images/PageNotFound.png';

type Nav = { navigate: (screen: string, params?: any) => void; goBack: () => void };
type Props = {
  navigation: Nav;
  route?: { params?: { type?: 'signup' | 'offline' | 'error'; message?: string } };
};

const SuccessScreen: React.FC<Props> = ({ navigation, route }) => {
  const type = route?.params?.type || 'signup';
  const customMessage = route?.params?.message;

  const data = {
    signup: { title: 'All The Best!', message: customMessage || 'Registration Successful!!!', btn: 'OK' },
    offline: { title: 'Offline', message: customMessage || 'Please check your internet connection', btn: 'OK' },
    error: { title: 'Error!', message: customMessage || 'Something Went Wrong', btn: 'OK' },
  } as const;

  const d = data[type];

  const onPress = () => {
    if (type === 'signup') {
      navigation.navigate('LoginWithMPINScreen');
    } else {
      navigation.goBack();
    }
  };

  useEffect(() => {
    if (type === 'signup') {
      console.log('Setting timeout for navigation to MainTabs');
      const t = setTimeout(() => {
        console.log('Navigating to MainTabs after 3 seconds');
        navigation.navigate('LoginWithMPINScreen');
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [type, navigation]);

  const getImageSource = () => {
    switch (type) {
      case 'signup':
        return ThankYouImage;
      case 'offline':
        return OfflineImage;
      case 'error':
        return ErrorImage;
      default:
        return ThankYouImage;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.blurBackdrop}>
        <View style={styles.content}>
          <View style={styles.backdrop}>
            <View style={styles.card}>
              <View style={styles.illusWrap}>
                <Image source={getImageSource()} style={styles.illusImage} />
              </View>
              <Text style={styles.title}>{d.title}</Text>
              <Text style={[styles.message, type === 'signup' && styles.messageSuccess]}>{d.message}</Text>
              <TouchableOpacity style={styles.button} onPress={onPress}>
                <Text style={styles.buttonText}>{d.btn}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SuccessScreen;