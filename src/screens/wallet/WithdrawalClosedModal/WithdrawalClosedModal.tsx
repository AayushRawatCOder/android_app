// src/screens/wallet/WithdrawalClosedModal/WithdrawalClosedModal.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Image,
} from 'react-native';
import { styles } from './WithdrawalClosedModal.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface WithdrawalClosedModalProps extends NavigationProps {
  visible: boolean;
  onClose: () => void;
  userBalance?: number;
  userName?: string;
}

const WithdrawalClosedModal: React.FC<WithdrawalClosedModalProps> = ({
  navigation,
  visible,
  onClose,
  userBalance = 1000000.0,
  userName = 'Karan'
}) => {
  const handleOK = () => {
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
               <Image source={backarrow} style={styles.backIcon}/>
              <Text style={styles.backText}>WITHDRAW FUND</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{userName}</Text>
              <Text style={styles.userBalance}>₹{userBalance.toFixed(1)}</Text>
            </View>

            <View style={styles.modalContainer}>
              <View style={styles.iconContainer}>
                <View style={styles.closedIcon}>
                  <Text style={styles.crossIcon}>✗</Text>
                </View>
              </View>

              <Text style={styles.closedTitle}>Closed!</Text>
              <Text style={styles.closedSubtitle}>Next withdrawal slot opens tomorrow</Text>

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
    </Modal>
  );
};

export default WithdrawalClosedModal;