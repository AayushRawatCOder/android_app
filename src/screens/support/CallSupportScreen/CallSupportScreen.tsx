// src/screens/support/CallSupportScreen/CallSupportScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { styles } from './CallSupportScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const CallSupportScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('Select Language');
  const [phoneNumber, setPhoneNumber] = useState('+91 9876543210');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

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
    navigation.navigate('CallingScreen', {
      phoneNumber,
      language: selectedLanguage,
      callType: 'Deposit Related Issue'
    });
  };

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setShowLanguageDropdown(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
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
            onPress={() => setShowLanguageDropdown(!showLanguageDropdown)}
          >
            <Text style={styles.globeIcon}>🌐</Text>
            <Text style={styles.dropdownText}>{selectedLanguage}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>

          {showLanguageDropdown && (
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
            <Text style={styles.phoneIcon}>📞</Text>
            <TextInput
              style={styles.phoneInput}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              editable={false}
            />
          </View>
        </View>

        <View style={styles.buttonSection}>
          <Button
            title="CALL ME NOW"
            onPress={handleCallNow}
            variant="primary"
            size="large"
          />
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