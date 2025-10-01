import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  TouchableOpacity,
  Image,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { styles } from './LoginWithMPINScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import personicon from '../../../assets/icons/person.badge.shield.checkmark.fill (1).png';
import WelcomeIcon from '../../../assets/icons/Welcome-1--Streamline-Brooklyn (2).png';
import fingerprintIcon from '../../../assets/icons/fi-rs-fingerprint (1).png';

const LoginWithMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [mpin, setMpin] = useState(['', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = useCallback((text: string, index: number) => {
    if (!/^[0-9]*$/.test(text)) return;
    const newMpin = [...mpin];
    newMpin[index] = text.slice(0, 1);
    setMpin(newMpin);
    setError(false);
    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
    if (!text && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }, [mpin]);

  const handleLogin = useCallback(() => {
    const fullMpin = mpin.join('');
    if (!fullMpin || fullMpin.length < 4) {
      setError(true);
      Alert.alert('Error', 'Please enter a complete 4-digit MPIN');
      return;
    }
    setError(false);
    Keyboard.dismiss();
    navigation.navigate('MainTabs');
  }, [mpin, navigation]);

  const handleForgotMPIN = useCallback(() => {
    Keyboard.dismiss();
    navigation.navigate('ChangeMPIN');
  }, [navigation]);

  const handleBoxPress = useCallback((index: number) => {
    inputRefs.current[index]?.focus();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Image source={personicon} style={styles.icon} />
              </View>
              <Text style={styles.title}>LOGIN</Text>
            </View>

            <View style={styles.welcomeBanner}>
              <View style={styles.bannerContent}>
                <Image source={WelcomeIcon} style={styles.bannericon} />
              </View>
            </View>

            <View style={styles.formContainer}>
              <Text style={styles.mpinLabel}>ENTER YOUR MPIN</Text>

              <View style={styles.mpinContainer}>
                {mpin.map((digit, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.mpinBox,
                      error && !digit && { borderColor: '#D81B3A' },
                    ]}
                    activeOpacity={0.7}
                    onPress={() => handleBoxPress(index)}
                    accessibilityLabel={`MPIN digit ${index + 1}`}
                    accessibilityHint="Tap to enter MPIN digit"
                  >
                    <TextInput
                      ref={(ref) => (inputRefs.current[index] = ref)}
                      style={styles.mpinBoxText}
                      value={digit}
                      onChangeText={(text) => handleInputChange(text, index)}
                      keyboardType="number-pad"
                      maxLength={1}
                      textAlign="center"
                      blurOnSubmit={false}
                      accessibilityLabel={`MPIN digit ${index + 1} input`}
                      accessibilityHint="Enter a single digit for MPIN"
                    />
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.buttonContainer}>
                <View style={styles.primaryButtonWrap}>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.7}
                    onPress={handleLogin}
                    accessibilityLabel="Login button"
                    accessibilityHint="Tap to login with your MPIN"
                  >
                    <Text style={styles.primaryButtonText}>LOGIN</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.forgotContainer}>
                <TouchableOpacity
                  onPress={handleForgotMPIN}
                  accessibilityLabel="Forgot MPIN"
                  accessibilityHint="Tap to reset your MPIN"
                >
                  <Text style={styles.forgotText}>Forgot MPIN?</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.fingerprintContainer}>
              <TouchableOpacity
                style={styles.fingerprintButton}
                activeOpacity={0.7}
                onPress={() => inputRefs.current[0]?.focus()}
                accessibilityLabel="Fingerprint login"
                accessibilityHint="Tap to use fingerprint authentication"
              >
                <Image source={fingerprintIcon} style={styles.icon} />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>
          © 2025 SANA777 PVT. LLM All Rights Reserved.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default LoginWithMPINScreen;