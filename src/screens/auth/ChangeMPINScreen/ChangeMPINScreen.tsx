import React, { useState } from 'react';
import { View, Text, TextInput, Alert, TouchableOpacity, ActivityIndicator, Modal, Image } from 'react-native';
import { styles } from './ChangeMPINScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import SuccessScreen from '../SuccessScreen';
import Lockicon from '../../../assets/icons/lock.fill.png';
import blackLockicon from '../../../assets/icons/lock.fill(1).png';
import backarrow from '../../../assets/icons/backarrow.png';

type Nav = { navigate: (screen: string, params?: any) => void; goBack: () => void };
type Props = { navigation: Nav };

const ChangeMPINScreen: React.FC<Props> = ({ navigation }) => {
  const [mpin, setMpin] = useState('');
  const [confirmMpin, setConfirmMpin] = useState('');
  const [showMpin, setShowMpin] = useState(false);
  const [showConfirmMpin, setShowConfirmMpin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successType, setSuccessType] = useState<'signup' | 'offline' | 'error'>('signup');
  const [successMessage, setSuccessMessage] = useState('');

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
      setSuccessType('signup');
      setSuccessMessage('MPIN changed successfully!');
      setShowSuccess(true);
    }, 2000);
  };

  const handleModalClose = () => {
    setShowSuccess(false);
    if (successType === 'signup') {
      navigation.navigate('LoginWithMPINScreen');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image source={backarrow} style={styles.backIcon} />
            </TouchableOpacity>
            <Text style={styles.title}>CHANGE MPIN</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>India's best satta matka app welcomes you</Text>

        <View style={styles.formContainer}>
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>New MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Image source={blackLockicon} style={styles.inputIconImg} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter New MPIN"
                placeholderTextColor="#9A9AA2"
                value={mpin}
                onChangeText={t => setMpin(t.replace(/[^0-9]/g, '').slice(0, 4))}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry={!showMpin}
              />
              <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowMpin(!showMpin)}>
                <Text style={styles.eyeIconText}>{showMpin ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Confirm New MPIN</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <Image source={blackLockicon} style={styles.inputIconImg} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Confirm New MPIN"
                placeholderTextColor="#9A9AA2"
                value={confirmMpin}
                onChangeText={t => setConfirmMpin(t.replace(/[^0-9]/g, '').slice(0, 4))}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry={!showConfirmMpin}
              />
              <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowConfirmMpin(!showConfirmMpin)}>
                <Text style={styles.eyeIconText}>{showConfirmMpin ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.buttonWrap}>
            <TouchableOpacity style={styles.button} onPress={handleSetMPIN} disabled={loading}>
              {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>UPDATE</Text>}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Keep MPIN confidential and avoid simple patterns</Text>
        </View>

        <Modal
          visible={showSuccess}
          transparent={true}
          animationType="fade"
          onRequestClose={handleModalClose}
        >
          <SuccessScreen
            navigation={navigation}
            route={{ params: { type: successType, message: successMessage, onNavigate: handleModalClose } }}
          />
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default ChangeMPINScreen;