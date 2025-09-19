// src/screens/auth/PersonalDetailsScreen/PersonalDetailsScreen.tsx - With Language Dropdown
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { styles } from './PersonalDetailsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const PersonalDetailsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const languages = [
    { label: 'Select', value: '' },
    { label: 'English', value: 'english' },
    { label: 'हिन्दी', value: 'hindi' },
    { label: 'मराठी', value: 'marathi' },
    { label: 'ગુજરાતી', value: 'gujarati' },
    { label: 'తెలుగు', value: 'telugu' },
    { label: 'ಕನ್ನಡ', value: 'kannada' },
    { label: 'বাংলা', value: 'bengali' },
    { label: 'Português', value: 'portuguese' },
  ];

  const handleContinue = async () => {
    if (!fullName.trim()) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }

    if (!selectedLanguage) {
      Alert.alert('Error', 'Please select a language');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('SetMPIN');
    }, 2000);
  };

  const selectLanguage = (language: any) => {
    setSelectedLanguage(language.value);
    setShowLanguageDropdown(false);
  };

  const getSelectedLanguageLabel = () => {
    const selected = languages.find(lang => lang.value === selectedLanguage);
    return selected ? selected.label : 'Select Language';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>👤</Text>
            </View>
            <Text style={styles.title}>PERSONAL DETAILS</Text>
            <Text style={styles.subtitle}>
              Keep Your Profile up to Date. Manage Your{'\n'}
              Personal Information Effortlessly.
            </Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Full Name:</Text>
              <View style={styles.inputContainer}>
                <View style={styles.inputIcon}>
                  <Text style={styles.inputIconText}>👤</Text>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  value={fullName}
                  onChangeText={setFullName}
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Select Language:</Text>
              <View style={styles.dropdownWrapper}>
                <TouchableOpacity
                  style={styles.dropdownContainer}
                  onPress={() => setShowLanguageDropdown(!showLanguageDropdown)}
                >
                  <View style={styles.inputIcon}>
                    <Text style={styles.inputIconText}>🌐</Text>
                  </View>
                  <Text style={[
                    styles.dropdownText,
                    !selectedLanguage && styles.dropdownPlaceholder
                  ]}>
                    {getSelectedLanguageLabel()}
                  </Text>
                  <Text style={styles.dropdownArrow}>▼</Text>
                </TouchableOpacity>

                {showLanguageDropdown && (
                  <>
                    <TouchableOpacity
                      style={styles.fullScreenBackdrop}
                      onPress={() => setShowLanguageDropdown(false)}
                    />
                    <View style={styles.dropdown}>
                      <ScrollView
                        style={styles.dropdownScroll}
                        showsVerticalScrollIndicator={false}
                      >
                        {languages.map((language, index) => (
                          <TouchableOpacity
                            key={language.value}
                            style={[
                              styles.dropdownOption,
                              selectedLanguage === language.value && styles.selectedOption,
                              index === languages.length - 1 && styles.lastOption
                            ]}
                            onPress={() => selectLanguage(language)}
                          >
                            <Text style={[
                              styles.dropdownOptionText,
                              selectedLanguage === language.value && styles.selectedOptionText
                            ]}>
                              {language.label}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  </>
                )}
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                title="CONTINUE"
                onPress={handleContinue}
                loading={loading}
                variant="primary"
                size="large"
              />
            </View>
          </View>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              2025 SANA 777. All Rights Reserved
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PersonalDetailsScreen;