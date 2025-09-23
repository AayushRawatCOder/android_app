// src/screens/support/HelpTypeSelectionModal/HelpTypeSelectionModal.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { styles } from './HelpTypeSelectionModal.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

interface HelpTypeSelectionModalProps extends NavigationProps {
  visible: boolean;
  onClose: () => void;
  onSelectType: (type: string) => void;
}

const HelpTypeSelectionModal: React.FC<HelpTypeSelectionModalProps> = ({
  navigation,
  visible,
  onClose,
  onSelectType
}) => {
  const [selectedType, setSelectedType] = useState<string>('');

  const helpTypes = [
    { id: 'deposit', label: 'Deposit', icon: '💳' },
    { id: 'withdrawal', label: 'Withdrawal', icon: '💰' },
    { id: 'general', label: 'General', icon: '❓' },
  ];

  const handleSelectType = (type: string) => {
    setSelectedType(type);
    onSelectType(type);
    onClose();
  };

  const handleBack = () => {
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backIcon}>←</Text>
              <Text style={styles.backText}>HELP & SUPPORT</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.illustrationContainer}>
              <View style={styles.illustrationPlaceholder}>
                <Text style={styles.illustrationIcon}>🎧</Text>
                <Text style={styles.illustrationText}>📞</Text>
                <Text style={styles.illustrationPerson}>👨‍💻</Text>
              </View>
            </View>

            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <Text style={styles.closeIcon}>✕</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.modalTitle}>What Type Of Help/ Call Do You Need?</Text>

              <View style={styles.typeOptions}>
                {helpTypes.map((type) => (
                  <TouchableOpacity
                    key={type.id}
                    style={styles.typeButton}
                    onPress={() => handleSelectType(type.id)}
                  >
                    <Text style={styles.typeIcon}>{type.icon}</Text>
                    <Text style={styles.typeLabel}>{type.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.liveChatSection}>
                <TouchableOpacity style={styles.liveChatButton}>
                  <Text style={styles.liveChatIcon}>💬</Text>
                  <View style={styles.liveChatContent}>
                    <Text style={styles.liveChatTitle}>Live Chat</Text>
                    <Text style={styles.liveChatSubtitle}>Chat in real time with a real support agent</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

export default HelpTypeSelectionModal;