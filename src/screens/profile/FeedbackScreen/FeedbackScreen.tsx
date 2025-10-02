import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
} from 'react-native';
import { styles } from './FeedbackScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import backarrow from '../../../assets/icons/backarrow.png';

const FeedbackScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [feedback, setFeedback] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState<{
    title: string;
    message: string;
    confirmAction?: () => void;
  }>({ title: '', message: '' });

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) {
      setModalContent({
        title: 'Error',
        message: 'Please enter your feedback before submitting.',
      });
      setModalVisible(true);
      return;
    }

    setModalContent({
      title: 'Success',
      message: 'Your feedback has been submitted successfully. Thank you!',
      confirmAction: () => {
        setFeedback('');
        navigation.goBack();
      },
    });
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.backText}>FEEDBACK</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.feedbackSection}>
          <Text style={styles.inputLabel}>Enter your feedback</Text>
          <TextInput
            style={styles.feedbackInput}
            placeholder="Share your thoughts, suggestions, or report any issues..."
            value={feedback}
            onChangeText={setFeedback}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
            placeholderTextColor="#999"
            maxLength={500}
          />

          <View style={styles.characterCount}>
            <Text style={styles.characterText}>
              Character limit: {feedback.length}/500
            </Text>
          </View>
        </View>

        <View style={styles.submitSection}>
          <Button
            title="SUBMIT FEEDBACK"
            onPress={handleSubmitFeedback}
            variant="primary"
            size="large"
          />
        </View>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{modalContent.title}</Text>
            <Text style={styles.modalMessage}>{modalContent.message}</Text>
            <View style={styles.modalButtons}>
              {modalContent.confirmAction ? (
                <>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalCancelButton]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.modalButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalConfirmButton]}
                    onPress={() => {
                      modalContent.confirmAction?.();
                      setModalVisible(false);
                    }}
                  >
                    <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>OK</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalConfirmButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>OK</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default FeedbackScreen;