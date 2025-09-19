// src/components/common/SuccessModal/SuccessModal.tsx
import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { styles } from './SuccessModal.styles';
import Button from '../Button';

interface SuccessModalProps {
  visible: boolean;
  title?: string;
  message?: string;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  visible,
  title = 'Payment Successful',
  message = 'Your transaction has been completed successfully',
  onClose,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <Text style={styles.successIcon}>✓</Text>
            </View>

            <Text style={styles.title}>{title}</Text>

            {message && (
              <Text style={styles.message}>{message}</Text>
            )}

            <View style={styles.buttonContainer}>
              <Button
                title="OK"
                onPress={onClose}
                variant="primary"
                size="large"
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;