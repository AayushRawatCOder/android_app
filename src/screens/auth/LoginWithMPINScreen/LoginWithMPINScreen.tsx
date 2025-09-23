// src/screens/auth/LoginWithMPINScreen/LoginWithMPINScreen.tsx - Welcome banner design
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { styles } from './LoginWithMPINScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginWithMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [mpin, setMpin] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!mpin) {
      Alert.alert('Error', 'Please enter your MPIN');
      return;
    }

    if (mpin.length !== 4) {
      Alert.alert('Error', 'MPIN must be exactly 4 digits');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('MainTabs');
    }, 2000);
  };

  const handleForgotMPIN = () => {
    navigation.navigate('ChangeMPIN');
  };

  const renderMPINBoxes = () => {
    const boxes = [];
    for (let i = 0; i < 4; i++) {
      boxes.push(
        <View key={i} style={styles.mpinBox}>
          <Text style={styles.mpinBoxText}>
            {mpin.length > i ? '*' : ''}
          </Text>
        </View>
      );
    }
    return boxes;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>👤</Text>
          </View>
          <Text style={styles.title}>LOGIN</Text>
        </View>

        <View style={styles.welcomeBanner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerText}>WELCOME</Text>
            <View style={styles.characterContainer}>
              <Text style={styles.character}>🎉</Text>
            </View>
          </View>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.mpinLabel}>ENTER YOUR MPIN</Text>

          <View style={styles.mpinContainer}>
            {renderMPINBoxes()}
            <TextInput
              style={styles.hiddenInput}
              value={mpin}
              onChangeText={setMpin}
              keyboardType="numeric"
              maxLength={4}
              autoFocus
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="LOGIN"
              onPress={handleLogin}
              loading={loading}
              variant="primary"
              size="large"
            />
          </View>

          <View style={styles.forgotContainer}>
            <TouchableOpacity onPress={handleForgotMPIN}>
              <Text style={styles.forgotText}>Forgot MPIN?</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.fingerprintContainer}>
          <TouchableOpacity style={styles.fingerprintButton}>
            <Text style={styles.fingerprintIcon}>👆</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            © 2025 SANA777 PVT. LLM All Rights Reserved.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginWithMPINScreen;