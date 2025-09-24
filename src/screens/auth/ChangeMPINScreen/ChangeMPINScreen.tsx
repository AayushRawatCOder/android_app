// src/screens/auth/ChangeMPINScreen/ChangeMPINScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Alert, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ChangeMPINScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import blackLockicon from '../../../assets/icons/lock.fill(1).png'

const ChangeMPINScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [currentMpin, setCurrentMpin] = useState('');
  const [newMpin, setNewMpin] = useState('');
  const [confirmMpin, setConfirmMpin] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [focus, setFocus] = useState<{ current: boolean; next: boolean; confirm: boolean }>({
    current: false,
    next: false,
    confirm: false,
  });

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
        { text: 'OK', onPress: () => navigation.navigate('LoginWithMPIN') },
      ]);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <View style={styles.headerIconWrap}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Text style={styles.backIcon}>←</Text>
                      </TouchableOpacity>
            </View>
            <Text style={styles.title}>CHANGE MPIN</Text>
          </View>
        </View>
          <Text style={styles.subtitle}>Enter your old MPIN and create a new one</Text>

        <View style={styles.formContainer}>
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Current MPIN</Text>
            <View
              style={[
                styles.inputContainer,
                focus.current ? styles.inputContainerFocused : undefined,
              ]}
            >
              <View style={styles.inputIcon}>
               <Image source={blackLockicon} style={styles.inputIconImg} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter Current MPIN"
                value={currentMpin}
                onChangeText={setCurrentMpin}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry={!showCurrent}
                placeholderTextColor="#9A9AA3"
                onFocus={() => setFocus((s) => ({ ...s, current: true }))}
                onBlur={() => setFocus((s) => ({ ...s, current: false }))}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowCurrent((v) => !v)}
                hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
              >
                <Icon name={showCurrent ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6C6C74" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>New MPIN</Text>
            <View
              style={[
                styles.inputContainer,
                focus.next ? styles.inputContainerFocused : undefined,
              ]}
            >
              <View style={styles.inputIcon}>
                <Image source={blackLockicon} style={styles.inputIconImg} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter New MPIN"
                value={newMpin}
                onChangeText={setNewMpin}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry={!showNew}
                placeholderTextColor="#9A9AA3"
                onFocus={() => setFocus((s) => ({ ...s, next: true }))}
                onBlur={() => setFocus((s) => ({ ...s, next: false }))}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowNew((v) => !v)}
                hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
              >
                <Icon name={showNew ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6C6C74" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Confirm New MPIN</Text>
            <View
              style={[
                styles.inputContainer,
                focus.confirm ? styles.inputContainerFocused : undefined,
              ]}
            >
              <View style={styles.inputIcon}>
                <Icon name="lock-reset" size={20} color="#6C6C74" />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Confirm New MPIN"
                value={confirmMpin}
                onChangeText={setConfirmMpin}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry={!showConfirm}
                placeholderTextColor="#9A9AA3"
                onFocus={() => setFocus((s) => ({ ...s, confirm: true }))}
                onBlur={() => setFocus((s) => ({ ...s, confirm: false }))}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowConfirm((v) => !v)}
                hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
              >
                <Icon name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6C6C74" />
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
              containerStyle={styles.button}
              textStyle={styles.buttonText}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Keep MPIN confidential and avoid simple patterns</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChangeMPINScreen;
