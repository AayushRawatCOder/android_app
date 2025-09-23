// src/screens/support/ChatSupportScreen/ChatSupportScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { styles } from './ChatSupportScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  isVoice?: boolean;
  duration?: string;
}

const ChatSupportScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'I Have Credit related issue',
      isUser: true,
      timestamp: '10:05 AM'
    },
    {
      id: '2',
      text: 'Dear Sir/Ma\'am,\n\nKindly share a screenshot of the successful UPI transaction made to our Sana777 application.\n\nPlease ensure the screenshot clearly shows the date, time, transaction ID, and the UPI app used (PhonePe, Google Pay, or Paytm).\n\nThis will help us verify and process your request promptly.',
      isUser: false,
      timestamp: '10:06 AM'
    },
    {
      id: '3',
      text: '',
      isUser: false,
      timestamp: '10:06 AM',
      isVoice: true,
      duration: '0:15'
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        text: newMessage,
        isUser: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleVoiceRecording = () => {
    setIsRecording(!isRecording);
    // Implement voice recording functionality
  };

  const handleAttachment = () => {
    navigation.navigate('ChatAttachment');
  };

  const renderMessage = (message: Message) => (
    <View key={message.id} style={[
      styles.messageContainer,
      message.isUser ? styles.userMessage : styles.supportMessage
    ]}>
      {message.isVoice ? (
        <View style={styles.voiceMessage}>
          <TouchableOpacity style={styles.playButton}>
            <Text style={styles.playIcon}>▶️</Text>
          </TouchableOpacity>
          <View style={styles.voiceProgress}>
            <Text style={styles.voiceDuration}>{message.duration}</Text>
          </View>
        </View>
      ) : (
        <Text style={[
          styles.messageText,
          message.isUser ? styles.userMessageText : styles.supportMessageText
        ]}>
          {message.text}
        </Text>
      )}
      <Text style={styles.messageTime}>{message.timestamp}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>CHAT SUPPORT</Text>
        </TouchableOpacity>
        <View style={styles.headerStatus}>
          <View style={styles.onlineIndicator} />
          <Text style={styles.supportName}>Sana777</Text>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Text style={styles.callIcon}>📞</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dateHeader}>
        <Text style={styles.dateText}>Today</Text>
      </View>

      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        {messages.map(renderMessage)}
      </ScrollView>

      <View style={styles.categoryButtons}>
        <TouchableOpacity style={styles.categoryButton}>
          <Text style={styles.categoryText}>Deposit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryButton}>
          <Text style={styles.categoryText}>Withdrawal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryButton}>
          <Text style={styles.categoryText}>Game Play</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryButton}>
          <Text style={styles.categoryText}>Other</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.emojiButton}>
          <Text style={styles.emojiIcon}>😊</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.messageInput}
          placeholder="Ask me anything"
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
        />

        <TouchableOpacity style={styles.attachmentButton} onPress={handleAttachment}>
          <Text style={styles.attachmentIcon}>📎</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.voiceButton, isRecording && styles.recordingButton]}
          onPress={handleVoiceRecording}
        >
          <Text style={styles.voiceIcon}>🎤</Text>
        </TouchableOpacity>

        {newMessage.trim() && (
          <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default ChatSupportScreen;