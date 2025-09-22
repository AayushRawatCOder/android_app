// src/screens/wallet/BankAddedSuccessScreen/BankAddedSuccessScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { styles } from './BankAddedSuccessScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

interface BankAddedSuccessScreenProps extends NavigationProps {
  visible?: boolean;
  onClose?: () => void;
}

const BankAddedSuccessScreen: React.FC<BankAddedSuccessScreenProps> = ({
  navigation,
  visible = true,
  onClose
}) => {
  const handleOK = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
  };

  const handleBack = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
  };

  const ModalContent = () => (
    <View style={styles.modalOverlay}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backIcon}>←</Text>
            <Text style={styles.backText}>ADD BANK</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Account Holder Name</Text>
          </View>

          <View style={styles.modalContainer}>
            <View style={styles.iconContainer}>
              <View style={styles.successIcon}>
                <Text style={styles.checkIcon}>✓</Text>
              </View>
            </View>

            <Text style={styles.successTitle}>Bank Added Successfully</Text>

            <View style={styles.buttonContainer}>
              <Button
                title="OK"
                onPress={handleOK}
                variant="primary"
                size="large"
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );

  if (visible && onClose) {
    return (
      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={onClose}
      >
        <ModalContent />
      </Modal>
    );
  }

  return <ModalContent />;
};

export default BankAddedSuccessScreen;