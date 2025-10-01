import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image } from 'react-native';
import { styles } from './ChatSupportScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import CallIcon from '../../../assets/icons/call.png';
import emojiIcon from '../../../assets/icons/emoji-happy.png';
import MicIcon from '../../../assets/icons/microphone-2.png';
import attachmentIcon from '../../../assets/icons/div.png';
import backarrow from '../../../assets/icons/backarrow.png';
import sendIcon from '../../../assets/icons/send-2.png';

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
      timestamp: '10:00 AM',
    },
    {
      id: '2',
      text: "Dear Sir/Ma'am,\n\nKindly share a screenshot of the successful UPI transaction made to our Sana777 application.\n\nPlease ensure the screenshot clearly shows the date, time, transaction ID, and the UPI app used (PhonePe, Google Pay, or Paytm).\n\nThis will help us verify and process your request promptly.",
      isUser: false,
      timestamp: '10:00 AM',
    },
    {
      id: '3',
      text: '',
      isUser: false,
      timestamp: '10:00 AM',
      isVoice: true,
      duration: '0:45',
    },
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const isTyping = newMessage.trim().length > 0;

  const scrollRef = useRef<KeyboardAwareScrollView>(null);

  // Auto scroll to bottom when new message added
  useEffect(() => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        text: newMessage,
        isUser: true,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages([...messages, message]);
      setNewMessage('');
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const handleVoiceRecording = () => {
    setIsRecording(!isRecording);
  };

  const handleAttachment = () => {
    navigation.navigate('ChatAttachment');
  };

  // ✅ Auto-scroll as soon as user types
  const handleInputChange = (text: string) => {
    setNewMessage(text);
    if (text.trim().length > 0 && isRecording) {
      setIsRecording(false);
    }
    // Scroll to bottom while typing
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 50);
  };

  const renderMessage = (message: Message) => (
    <View key={message.id} style={styles.messageWrapper}>
      {!message.isUser && <Text style={styles.senderName}>SANA777</Text>}
      <View
        style={[
          styles.messageContainer,
          message.isUser ? styles.userMessage : styles.supportMessage,
        ]}
      >
        {message.isVoice ? (
          <View style={styles.voiceMessage}>
            <TouchableOpacity style={styles.playButton}>
              <Text style={styles.playIcon}>▶</Text>
            </TouchableOpacity>
            <View style={styles.waveform}>
              {new Array(8).fill(0).map((_, i) => (
                <View key={i} style={styles.waveBar} />
              ))}
            </View>
            <Text style={styles.voiceDuration}>{message.duration}</Text>
          </View>
        ) : (
          <Text
            style={[
              styles.messageText,
              message.isUser
                ? styles.userMessageText
                : styles.supportMessageText,
            ]}
          >
            {message.text}
          </Text>
        )}
      </View>
      <Text
        style={[styles.messageTime, message.isUser && styles.userMessageTime]}
      >
        {message.timestamp}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon} />
          <View>
            <Text style={styles.chatSupportText}>CHAT SUPPORT</Text>
            <View style={styles.supportInfo}>
              <View style={styles.onlineIndicator} />
              <Text style={styles.supportName}>Karan</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.callButton}
          onPress={() => navigation.navigate('CallSupport')}
        >
          <Image
            source={CallIcon}
            style={{ width: 30, height: 30, tintColor: '#fff' }}
          />
        </TouchableOpacity>
      </View>

      {/* Date header */}
      <View style={styles.dateHeader}>
        <Text style={styles.dateText}>Today</Text>
      </View>

      {/* Messages */}
      <KeyboardAwareScrollView
        ref={scrollRef}
        style={styles.messagesContainer}
        enableOnAndroid
        extraScrollHeight={80}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(renderMessage)}
      </KeyboardAwareScrollView>

      {/* Category buttons */}
      <View style={styles.categoryButtons}>
        {['Deposit', 'Withdrawal', 'Game Play', 'Other'].map(cat => (
          <TouchableOpacity key={cat} style={styles.categoryButton}>
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.emojiButton}>
          <Image source={emojiIcon} style={styles.emojiIcon} />
        </TouchableOpacity>

          <TextInput
            style={styles.messageInput}
            placeholder="Ask me anything"
            placeholderTextColor="#999"
            value={newMessage}
            onChangeText={handleInputChange}
            multiline
          />

        <TouchableOpacity
          style={styles.attachmentButton}
          onPress={handleAttachment}
        >
          <View style={styles.attachmentIconContainer}>
            <Image source={attachmentIcon} style={styles.attachmentIcon} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.micButton,
            !isTyping && isRecording && styles.recordingButton,
          ]}
          onPress={isTyping ? handleSendMessage : handleVoiceRecording}
        >
          {isTyping ? (
            <Image source={sendIcon} style={styles.sendIcon} />
          ) : (
            <Image source={MicIcon} style={styles.micIcon} />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ChatSupportScreen;
