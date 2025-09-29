import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { styles } from './ChatAttachmentScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import CallIcon from '../../../assets/icons/call.png';
import backarrow from '../../../assets/icons/backarrow.png'

const ChatAttachmentScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const attachmentOptions = [
    { id: 'pdf', label: 'PDF', icon: '📄' },
    { id: 'image', label: 'IMAGE', icon: '🖼️' },
    { id: 'video', label: 'VIDEO', icon: '🎥' },
    { id: 'audio', label: 'AUDIO', icon: '🎵' },
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleAttachmentSelect = (type: string) => {
    Alert.alert('Attachment', `Selected ${type} attachment`);
    navigation.goBack();
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
             <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
             <Image source={backarrow} style={styles.backIcon}/>
            <View>
              <Text style={styles.chatSupportText}>CHAT SUPPORT</Text>
              <View style={styles.supportInfo}>
                <View style={styles.onlineIndicator} />
                <Text style={styles.supportName}>Karan</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.callButton}>
            <Image source={CallIcon} style={{ width: 30, height: 30, tintColor: '#fff' }} />
          </TouchableOpacity>
        </View>

      <View style={styles.content}>
        <View style={styles.welcomeMessage}>
          <View style={styles.supportAvatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
          <View style={styles.messageContent}>
            <Text style={styles.supportName}>Sana777</Text>
            <Text style={styles.welcomeText}>Welcome to Sana777</Text>
            <Text style={styles.welcomeSubtext}>My name is Sana777</Text>
            <Text style={styles.welcomeSubtext}>How may I help you today?</Text>
          </View>
        </View>

        <View style={styles.attachmentSectionwrp}>
          <View style={styles.attachmentSection}>
          <Text style={styles.attachmentTitle}>ATTACHMENT</Text>

          <View style={styles.attachmentGrid}>
            {attachmentOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.attachmentOption}
                onPress={() => handleAttachmentSelect(option.label)}
              >
                <Text style={styles.attachmentLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelText}>CANCEL</Text>
          </TouchableOpacity>
        </View>
        </View>

        <View style={styles.helpText}>
          <Text style={styles.helpMessage}>
            To help us better, please upload a screenshot of your payment receipt or issue screen.
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.emojiButton}>
            <Text style={styles.emojiIcon}>😊</Text>
          </TouchableOpacity>

          <View style={styles.messageInputPlaceholder}>
            <Text style={styles.placeholderText}>Type your message...</Text>
          </View>

          <TouchableOpacity style={styles.attachmentButton}>
            <Text style={styles.attachmentIcon}>📎</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.voiceButton}>
            <Text style={styles.voiceIcon}>🎤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChatAttachmentScreen;