// src/screens/support/CallingScreen/CallingScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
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
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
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
    setIsMuted(!isMuted);
  };

  const handleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CALLING</Text>
      </View>

      <View style={styles.content}>
        {/* Call Info */}
        <View style={styles.callInfo}>
          <Text style={styles.callerName}>Karan</Text>
          <Text style={styles.callStatus}>
            {callStatus === 'calling' ? 'Ringing...' :
             callStatus === 'connected' ? 'Connected' :
             'Call Ended'}
          </Text>
        </View>

        {/* SANA777 Logo Container */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            {/* Replace this with actual logo image */}
            {/* <Text style={styles.logoText}>SANA777</Text> */}
            {/* Uncomment and use actual logo when available */}
            <Image source={require('../../../assets/images/Logo.png')} style={styles.logo} />
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controlsContainer}>
          <TouchableOpacity 
            style={[styles.controlButton, isSpeakerOn && styles.controlButtonActive]} 
            onPress={handleSpeaker}
          >
            <Text style={styles.speakerIcon}>🔊</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.controlButton, isMuted && styles.controlButtonActive]} 
            onPress={handleMute}
          >
            <Text style={styles.muteIcon}>🎤</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.endCallButton} onPress={handleEndCall}>
            <Text style={styles.endCallIcon}>📞</Text>
          </TouchableOpacity>
        </View>

        {/* End Call Message */}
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