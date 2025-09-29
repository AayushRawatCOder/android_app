// src/screens/profile/FeedbackScreen/FeedbackScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { styles } from './FeedbackScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import backarrow from '../../../assets/icons/backarrow.png'

const FeedbackScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [feedback, setFeedback] = useState('');

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) {
      Alert.alert('Error', 'Please enter your feedback before submitting.');
      return;
    }

    Alert.alert(
      'Success',
      'Your feedback has been submitted successfully. Thank you!',
      [
        {
          text: 'OK',
          onPress: () => {
            setFeedback('');
            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon}/>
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
          />

          <View style={styles.characterCount}>
            <Text style={styles.characterText}>
              Character limit: 0/500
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
    </SafeAreaView>
  );
};

export default FeedbackScreen;