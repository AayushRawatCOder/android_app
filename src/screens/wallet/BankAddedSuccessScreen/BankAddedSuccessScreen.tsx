// src/screens/wallet/BankAddedSuccessScreen/BankAddedSuccessScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal, Image } from 'react-native';
import { styles } from './BankAddedSuccessScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';

interface BankAddedSuccessScreenProps extends NavigationProps {
  visible?: boolean;
  onClose?: () => void;
}

const BankAddedSuccessScreen: React.FC<BankAddedSuccessScreenProps> = ({
  navigation,
  visible = true,
  onClose,
}) => {
  const handleOK = () => {
    if (onClose) {
      onClose();
    }
    navigation.navigate('MainTabs', { 
      screen: 'Passbook',
    } as never); 
  };

  const handleBack = () => {
    if (onClose) {
      onClose();
      return;
    }
    navigation.goBack();
  };

  const ModalContent = () => (
    <View style={styles.modalOverlay}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.modalContainer}>
            <View style={styles.iconContainer}>
              <View style={styles.successIcon}>
                <Text style={styles.checkIcon}>✓</Text>
              </View>
            </View>
            <Text style={styles.successTitle}>Bank Added Successfully</Text>
            <View style={styles.buttonContainer}>
              <Button title="OK" onPress={handleOK} variant="primary" size="large" />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );

  if (visible && onClose) {
    return (
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <ModalContent />
      </Modal>
    );
  }

  return <ModalContent />;
};

export default BankAddedSuccessScreen;
