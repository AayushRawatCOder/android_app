// src/screens/support/VoiceRecordingChatScreen/VoiceRecordingChatScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './VoiceRecordingChatScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

const VoiceRecordingChatScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [isRecording, setIsRecording] = useState(true);
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // Send the voice message
    navigation.goBack();
  };

  const handlePauseRecording = () => {
    setIsRecording(!isRecording);
  };

  const handleCancelRecording = () => {
    setIsRecording(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
           <Image source={backarrow} style={styles.backIcon}/>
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

      <View style={styles.content}>
        <View style={styles.recordingContainer}>
          <View style={styles.recordingInfo}>
            <Text style={styles.recordingText}>
              {isRecording ? 'Recording...' : 'Recording Paused'}
            </Text>
            <Text style={styles.recordingTime}>{formatTime(recordingTime)}</Text>
          </View>

          <View style={styles.waveformContainer}>
            <View style={styles.waveform}>
              {[...Array(20)].map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.waveformBar,
                    {
                      height: isRecording ? Math.random() * 40 + 10 : 10,
                      backgroundColor: isRecording ? '#E91E63' : '#999'
                    }
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.controlsContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancelRecording}
            >
              <Text style={styles.cancelIcon}>🗑️</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.recordButton, !isRecording && styles.pausedButton]}
              onPress={handlePauseRecording}
            >
              <View style={styles.recordingIndicator}>
                {isRecording ? (
                  <View style={styles.pauseIcon}>
                    <View style={styles.pauseBar} />
                    <View style={styles.pauseBar} />
                  </View>
                ) : (
                  <Text style={styles.playIcon}>▶️</Text>
                )}
              </View>
              <Text style={styles.recordingTimer}>01:05</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.sendButton}
              onPress={handleStopRecording}
            >
              <Text style={styles.sendIcon}>➤</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default VoiceRecordingChatScreen;