// src/screens/support/CallingScreen/CallingScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { styles } from './CallingScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CallingScreenProps extends NavigationProps {
  route?: {
    params?: {
      phoneNumber: string;
      language: string;
      callType: string;
    };
  };
}

const CallingScreen: React.FC<CallingScreenProps> = ({ navigation, route }) => {
  const [callStatus, setCallStatus] = useState<'calling' | 'connected' | 'ended'>('calling');
  const phoneNumber = route?.params?.phoneNumber || '+91 9876543210';

  useEffect(() => {
    // Simulate call connecting after 3 seconds
    const timer = setTimeout(() => {
      setCallStatus('connected');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleEndCall = () => {
    setCallStatus('ended');
    // Show end call message and navigate back
    setTimeout(() => {
      navigation.goBack();
    }, 1500);
  };

  const handleMute = () => {
    // Implement mute functionality
  };

  const handleSpeaker = () => {
    // Implement speaker functionality
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.callInfo}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>S</Text>
          </View>
          <Text style={styles.callerName}>Karan</Text>
          <Text style={styles.callStatus}>
            {callStatus === 'calling' ? 'Ringing...' :
             callStatus === 'connected' ? 'Connected' :
             'Call Ended'}
          </Text>
        </View>

        <View style={styles.brandingContainer}>
          <Text style={styles.brandingText}>SANA777</Text>
        </View>

        <View style={styles.controlsContainer}>
          <TouchableOpacity style={styles.controlButton} onPress={handleSpeaker}>
            <Text style={styles.controlIcon}>🔊</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton} onPress={handleMute}>
            <Text style={styles.controlIcon}>🔇</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.endCallButton} onPress={handleEndCall}>
            <Text style={styles.endCallIcon}>📞</Text>
          </TouchableOpacity>
        </View>

        {callStatus === 'ended' && (
          <View style={styles.endCallMessage}>
            <Text style={styles.endCallText}>Your call has ended.</Text>
            <Text style={styles.endCallSubtext}>
              You may request another call if you have another question or different issue.
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default CallingScreen;