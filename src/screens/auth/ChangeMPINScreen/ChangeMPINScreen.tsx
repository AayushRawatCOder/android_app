// src/screens/auth/ChangeMPINScreen/ChangeMPINScreen.tsx - Three MPIN fields
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { styles } from './ChangeMPINScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const ChangeMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [currentMpin, setCurrentMpin] = useState('');
  const [newMpin, setNewMpin] = useState('');
  const [confirmMpin, setConfirmMpin] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChangeMPIN = async () => {
    if (!currentMpin || !newMpin || !confirmMpin) {
      Alert.alert('Error', 'Please fill all MPIN fields');
      return;
    }

    if (currentMpin.length !== 4 || newMpin.length !== 4 || confirmMpin.length !== 4) {
      Alert.alert('Error', 'All MPINs must be exactly 4 digits');
      return;
    }

    if (newMpin !== confirmMpin) {
      Alert.alert('Error', 'New MPIN does not match');
      return;
    }

    if (currentMpin === newMpin) {
      Alert.alert('Error', 'New MPIN must be different from current MPIN');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'MPIN changed successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('LoginWithMPIN') }
      ]);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔄</Text>
          </View>
          <Text style={styles.title}>CHANGE MPIN</Text>
          <Text style={styles.subtitle}>
            Enter your old MPIN and create new one
          </Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Current MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Text style={styles.inputIconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter Current MPIN"
                value={currentMpin}
                onChangeText={setCurrentMpin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry={!showCurrent}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowCurrent(!showCurrent)}
              >
                <Text style={styles.eyeIconText}>{showCurrent ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>New MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Text style={styles.inputIconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter New MPIN"
                value={newMpin}
                onChangeText={setNewMpin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry={!showNew}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowNew(!showNew)}
              >
                <Text style={styles.eyeIconText}>{showNew ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Confirm New MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Text style={styles.inputIconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Confirm New MPIN"
                value={confirmMpin}
                onChangeText={setConfirmMpin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry={!showConfirm}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowConfirm(!showConfirm)}
              >
                <Text style={styles.eyeIconText}>{showConfirm ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="UPDATE"
              onPress={handleChangeMPIN}
              loading={loading}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChangeMPINScreen;