// src/screens/auth/SetMPINScreen/SetMPINScreen.tsx - With eye icons for visibility
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { styles } from './SetMPINScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const SetMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [mpin, setMpin] = useState('');
  const [confirmMpin, setConfirmMpin] = useState('');
  const [showMpin, setShowMpin] = useState(false);
  const [showConfirmMpin, setShowConfirmMpin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSetMPIN = async () => {
    if (!mpin || !confirmMpin) {
      Alert.alert('Error', 'Please enter MPIN in both fields');
      return;
    }

    if (mpin.length !== 4) {
      Alert.alert('Error', 'MPIN must be exactly 4 digits');
      return;
    }

    if (mpin !== confirmMpin) {
      Alert.alert('Error', 'MPIN does not match');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Success', {
        type: 'signup',
        message: 'MPIN created successfully!'
      });
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔒</Text>
          </View>
          <Text style={styles.title}>SET YOUR MPIN</Text>
          <Text style={styles.subtitle}>
            Please Create a 4-Digit MPIN to Secure Your Account.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Set MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Text style={styles.inputIconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter MPIN"
                value={mpin}
                onChangeText={setMpin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry={!showMpin}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowMpin(!showMpin)}
              >
                <Text style={styles.eyeIconText}>{showMpin ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Confirm MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Text style={styles.inputIconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Confirm MPIN"
                value={confirmMpin}
                onChangeText={setConfirmMpin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry={!showConfirmMpin}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowConfirmMpin(!showConfirmMpin)}
              >
                <Text style={styles.eyeIconText}>{showConfirmMpin ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="FINISH"
              onPress={handleSetMPIN}
              loading={loading}
              variant="primary"
              size="large"
            />
          </View>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Your MPIN is encrypted and stored securely
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SetMPINScreen;