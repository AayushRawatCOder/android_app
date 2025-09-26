// src/screens/auth/LoginWithMPINScreen/LoginWithMPINScreen.tsx
import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Alert, TouchableOpacity, Image } from 'react-native';
import { styles } from './LoginWithMPINScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import personicon from '../../../assets/icons/person.badge.shield.checkmark.fill (1).png'
import WelcomeIcon from '../../../assets/icons/Welcome-1--Streamline-Brooklyn (2).png'
import fingerprintIcon from '../../../assets/icons/fi-rs-fingerprint (1).png'

const LoginWithMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [mpin, setMpin] = useState('');
  const inputRef = useRef<TextInput>(null);

  const handleLogin = () => {
    if (!mpin) {
      Alert.alert('Error', 'Please enter your MPIN');
      return;
    }
    if (mpin.length !== 4) {
      Alert.alert('Error', 'MPIN must be exactly 4 digits');
      return;
    }
    navigation.navigate('MainTabs');
  };

  const handleForgotMPIN = () => {
    navigation.navigate('ChangeMPIN');
  };

  const renderMPINBoxes = () => {
    const arr = new Array(4).fill(0);
    return arr.map((_, i) => (
      <TouchableOpacity key={i} style={styles.mpinBox} activeOpacity={0.8} onPress={() => inputRef.current?.focus()}>
        <Text style={styles.mpinBoxText}>{mpin.length > i ? '•' : ''}</Text>
      </TouchableOpacity>
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Image source={personicon} style={styles.icon}/>
          </View>
          <Text style={styles.title}>LOGIN</Text>
        </View>

        <View style={styles.welcomeBanner}>
          <View style={styles.bannerContent}>
           <Image source={WelcomeIcon} style={styles.bannericon}/>
          </View>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.mpinLabel}>ENTER YOUR MPIN</Text>

          <View style={styles.mpinContainer}>
            {renderMPINBoxes()}
            <TextInput
              ref={inputRef}
              style={styles.hiddenInput}
              value={mpin}
              onChangeText={(t) => setMpin(t.replace(/[^0-9]/g, '').slice(0, 4))}
              inputMode="numeric"
              keyboardType="number-pad"
              maxLength={4}
              autoFocus
            />
          </View>

          <View style={styles.buttonContainer}>
            <View style={styles.primaryButtonWrap}>
              <TouchableOpacity style={styles.primaryButton} activeOpacity={0.9} onPress={handleLogin}>
                <Text style={styles.primaryButtonText}>LOGIN</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.forgotContainer}>
            <TouchableOpacity onPress={handleForgotMPIN}>
              <Text style={styles.forgotText}>Forgot MPIN?</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.fingerprintContainer}>
          <TouchableOpacity style={styles.fingerprintButton} activeOpacity={0.85} onPress={() => inputRef.current?.focus()}>
            <Image source={fingerprintIcon} style={styles.icon}/>
          </TouchableOpacity>
        </View>

      </View>
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>© 2025 SANA777 PVT. LLM All Rights Reserved.</Text>
        </View>
    </SafeAreaView>
  );
};

export default LoginWithMPINScreen;
