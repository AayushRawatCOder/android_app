import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { styles } from './SignupScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import PersonIcon from '../../../assets/icons/personfillbadgeplus.png';

type Nav = { navigate: (screen: string, params?: any) => void };
type Props = { navigation: Nav };

const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const showErrorAlert = (msg: string) => {
    Alert.alert('Invalid phone number', msg, [{ text: 'OK' }]);
  };

  const handleGetOTP = () => {
    if (!phone.trim()) {
      const msg = 'Please enter your phone number';
      setError(msg);
      showErrorAlert(msg);
      return;
    }
    if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
      const msg = 'Please enter a valid 10-digit phone number';
      setError(msg);
      showErrorAlert(msg);
      return;
    }

    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTP', { phone });
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.iconRow}>
              <Image source={PersonIcon} style={styles.illusImage} />
              <Text style={styles.headerText}>SIGN UP & LOGIN</Text>
            </View>
          </View>

          <Text style={styles.subtitle}>
            Players You are Welcome in Sana777
          </Text>

          <View style={styles.inputWrapper}>
            {/* <Text style={styles.inputIcon}>📱</Text> */}
            <Image
              source={require('../../../assets/icons/mobile-2.png')}
              style={styles.inputIcon}
              resizeMode="contain"
            />
            <TextInput
              style={styles.input}
              placeholder="Enter Mobile Number"
              value={phone}
              onChangeText={text => {
                setPhone(text);
                setError('');
              }}
              keyboardType="phone-pad"
              maxLength={10}
              placeholderTextColor="#9E9E9E"
              returnKeyType="done"
            />
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleGetOTP}
            disabled={loading}
            style={[styles.ctaButton, loading && styles.ctaDisabled]}
          >
            <Text style={styles.ctaText}>
              {loading ? 'PLEASE WAIT…' : 'GET OTP'}
            </Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              For your security, do not share this OTP with anyone.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;
