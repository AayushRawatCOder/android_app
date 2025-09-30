import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  TouchableOpacity,
  Image,
  Keyboard,
} from 'react-native';
import { styles } from './LoginWithMPINScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import personicon from '../../../assets/icons/person.badge.shield.checkmark.fill (1).png';
import WelcomeIcon from '../../../assets/icons/Welcome-1--Streamline-Brooklyn (2).png';
import fingerprintIcon from '../../../assets/icons/fi-rs-fingerprint (1).png';

const LoginWithMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [mpin, setMpin] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleLogin = useCallback(() => {
    if (!mpin) {
      setError(true);
      Alert.alert('Error', 'Please enter your MPIN');
      return;
    }
    if (mpin.length !== 4) {
      setError(true);
      Alert.alert('Error', 'MPIN must be exactly 4 digits');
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

  const renderMPINBoxes = useCallback(() => {
    const arr = new Array(4).fill(0);
    return arr.map((_, i) => (
      <TouchableOpacity
        key={i}
        style={[
          styles.mpinBox,
          error && mpin.length < 4 && { borderColor: '#D81B3A' },
        ]}
        activeOpacity={0.7}
        onPress={() => inputRef.current?.focus()}
        accessibilityLabel={`MPIN digit ${i + 1}`}
        accessibilityHint="Tap to enter MPIN digit"
      >
        <Text style={styles.mpinBoxText}>{mpin.length > i ? '•' : ''}</Text>
      </TouchableOpacity>
    ));
  }, [mpin, error]);

  return (
    <SafeAreaView style={styles.container}>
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
            {renderMPINBoxes()}
            {/* <TextInput
              ref={inputRef}
              style={[styles.hiddenInput, { height: 0, width: 0 }]}
              value={mpin}
              onChangeText={(t) => {
                setMpin(t.replace(/[^0-9]/g, '').slice(0, 4));
                setError(false);
              }}
              inputMode="numeric"
              keyboardType="number-pad"
              maxLength={4}
              caretHidden
              accessibilityLabel="MPIN input"
              accessibilityHint="Enter your 4-digit MPIN"
            />
          </View> */}
            <TextInput
              ref={inputRef}
              style={{
                position: 'absolute',
                opacity: 0,
                height: 1,
                width: 1,
              }}
              value={mpin}
              onChangeText={t => {
                setMpin(t.replace(/[^0-9]/g, '').slice(0, 4));
                setError(false);
              }}
              inputMode="numeric"
              keyboardType="number-pad"
              maxLength={4}
              caretHidden
              accessibilityLabel="MPIN input"
              accessibilityHint="Enter your 4-digit MPIN"
            />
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
            onPress={() => inputRef.current?.focus()}
            accessibilityLabel="Fingerprint login"
            accessibilityHint="Tap to use fingerprint authentication"
          >
            <Image source={fingerprintIcon} style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>
          © 2025 SANA777 PVT. LLM All Rights Reserved.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default LoginWithMPINScreen;
