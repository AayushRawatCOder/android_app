import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { styles } from './CallSupportScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlobelIcon from '../../../assets/icons/fi-rr-world.png';
import CallIcon from '../../../assets/icons/fi-rr-phone-call.png';
import backarrow from '../../../assets/icons/backarrow.png'

type CallState = 'initial' | 'connecting' | 'connected' | 'ended';

const CallSupportScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('Select Language');
  const [phoneNumber, setPhoneNumber] = useState('+91 9876543210');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [callState, setCallState] = useState<CallState>('initial');

  const languages = [
    'English',
    'Hindi',
    'Tamil',
    'Telugu',
    'Marathi',
    'Bengali',
    'Gujarati',
    'Kannada'
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleCallNow = () => {
    setCallState('connecting');
     navigation.navigate("CallingScreen");
    setTimeout(() => {
      setCallState('connected');
      setTimeout(() => {
        setCallState('ended');
      }, 3000);
    }, 2000);
  };

  const handleCancelRequest = () => {
    setCallState('initial');
  };

  const handleEndCall = () => {
    setCallState('initial');
  };

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setShowLanguageDropdown(false);
  };

  const renderButton = () => {
    switch (callState) {
      case 'connecting':
        return (
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancelRequest}>
            <Text style={styles.cancelButtonText}>CANCEL REQUEST</Text>
          </TouchableOpacity>
        );
      case 'connected':
        return (
          <TouchableOpacity style={styles.endCallButton} onPress={handleEndCall}>
            <Text style={styles.endCallButtonText}>END CALL</Text>
          </TouchableOpacity>
        );
      case 'ended':
        return null;
      default:
        return (
          <TouchableOpacity style={styles.callButton} onPress={handleCallNow}>
            <Text style={styles.callButtonText}>CALL ME NOW</Text>
          </TouchableOpacity>
        );
    }
  };

  const renderStatusMessage = () => {
    switch (callState) {
      case 'connecting':
        return (
          <View style={styles.statusContainer}>
            <View style={styles.statusRow}>
              <View style={styles.statusIconGreen}>
                <Text style={styles.checkIcon}>✓</Text>
              </View>
              <Text style={styles.statusTextGreen}>Connecting you to customer service</Text>
            </View>
            <Text style={styles.statusDescription}>
              We are connecting you to customer service now.{'\n'}
              When your phone rings, please answer it. If you{'\n'}
              cannot accept the call anymore, feel free to cancel{'\n'}
              the request below.
            </Text>
          </View>
        );
      case 'connected':
        return (
          <View style={styles.statusContainer}>
            <View style={styles.statusRow}>
              <View style={styles.statusIconGreen}>
                <Text style={styles.checkIcon}>✓</Text>
              </View>
              <Text style={styles.statusTextGreen}>You are connected</Text>
            </View>
            <Text style={styles.statusDescription}>
              If you believe this is a mistake, tap the End call{'\n'}
              button
            </Text>
          </View>
        );
      case 'ended':
        return (
          <View style={styles.statusContainer}>
            <View style={styles.statusRow}>
              <View style={styles.statusIconRed}>
                <Text style={styles.crossIcon}>×</Text>
              </View>
              <Text style={styles.statusTextRed}>Your call has ended</Text>
            </View>
            <Text style={styles.statusDescription}>
              You may request another call if you have another{'\n'}
              question or different issue.
            </Text>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>CALL US</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.infoSection}>
          <Text style={styles.infoText}>A customer service associate will now call you about:</Text>
          <Text style={styles.issueType}>Deposit Related Issue</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.fieldLabel}>Preferred language</Text>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => callState === 'initial' && setShowLanguageDropdown(!showLanguageDropdown)}
            disabled={callState !== 'initial'}
          >
            <View style={styles.globeIconContainer}>
              <Image source={GlobelIcon} style={styles.globeIcon}/>
            </View>
            <Text style={[styles.dropdownText, callState !== 'initial' && styles.disabledText]}>{selectedLanguage}</Text>
            <Text style={[styles.dropdownArrow, callState !== 'initial' && styles.disabledText]}>⌄</Text>
          </TouchableOpacity>

          {showLanguageDropdown && callState === 'initial' && (
            <View style={styles.dropdownMenu}>
              {languages.map((language) => (
                <TouchableOpacity
                  key={language}
                  style={styles.dropdownItem}
                  onPress={() => handleLanguageSelect(language)}
                >
                  <Text style={styles.dropdownItemText}>{language}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.fieldLabel}>We will call you on this number</Text>
          <View style={styles.phoneInputContainer}>
            <View style={styles.phoneIconContainer}>
              <Image source={CallIcon} style={styles.phoneIcon}/>
            </View>
            <Text style={[styles.phoneText, callState !== 'initial' && styles.disabledText]}>{phoneNumber}</Text>
          </View>
        </View>

        {renderStatusMessage()}

        <View style={styles.spacer} />

        <View style={styles.buttonContainer}>
          {renderButton()}
        </View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            If your call gets disconnected, we may use this number to call you back immediately.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CallSupportScreen;