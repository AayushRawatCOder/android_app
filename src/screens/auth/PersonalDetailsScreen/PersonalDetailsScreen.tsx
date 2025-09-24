import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './PersonalDetailsScreen.styles';
import personImg from '../../../assets/icons/person.fill.png';
import personImginblack from '../../../assets/icons/All Icons.png';
import globelImg from '../../../assets/icons/All Icons (1).png';

type Nav = { navigate: (screen: string, params?: any) => void };
type Props = { navigation: Nav };

const PersonalDetailsScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const languages = [
    { label: 'Select Language', value: '' },
    { label: 'English', value: 'english' },
    { label: 'हिन्दी', value: 'hindi' },
    { label: 'मराठी', value: 'marathi' },
    { label: 'ગુજરાતી', value: 'gujarati' },
    { label: 'తెలుగు', value: 'telugu' },
    { label: 'ಕನ್ನಡ', value: 'kannada' },
    { label: 'বাংলা', value: 'bengali' },
    { label: 'Português', value: 'portuguese' },
  ];

  const showErrorAlert = (msg: string) => {
    Alert.alert('Missing information', msg, [{ text: 'OK' }]);
  };

  const handleContinue = () => {
    if (!fullName.trim()) {
      const msg = 'Please enter your full name';
      setError(msg);
      showErrorAlert(msg);
      return;
    }

    if (!selectedLanguage) {
      const msg = 'Please select a language';
      setError(msg);
      showErrorAlert(msg); 
      return;
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('SetMPIN');
    }, 2000);
  };

  const selectLanguage = (language: any) => {
    setSelectedLanguage(language.value);
    setOpen(false);
    setError('');
  };

  const getSelectedLanguageLabel = () => {
    const selected = languages.find(lang => lang.value === selectedLanguage);
    return selected ? selected.label : 'Select Language';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.flexContainer}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.titleRow}>
                <View style={styles.headerIconWrap}>
                  <Image source={personImg} style={styles.illusImage} />
                </View>
                <Text style={styles.title}>PERSONAL DETAILS</Text>
              </View>
              <Text style={styles.subtitle}>
                Keep Your Profile up to Date. Manage Your Personal Information Effortlessly.
              </Text>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Full Name:</Text>
                <View style={styles.inputContainer}>
                  <Image source={personImginblack} style={styles.inputIconText}/>
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#9A9AA2"
                    value={fullName}
                    onChangeText={(text) => {
                      setFullName(text);
                      setError('');
                    }}
                  />
                </View>
              </View>

              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Select Language:</Text>
                <TouchableOpacity style={styles.dropdownContainer} onPress={() => setOpen(!open)}>
                   <Image source={globelImg} style={styles.inputIconText}/>
                  <Text style={[styles.dropdownText, !selectedLanguage && styles.dropdownPlaceholder]}>
                    {getSelectedLanguageLabel()}
                  </Text>
                  <Text style={styles.dropdownArrow}>▾</Text>
                </TouchableOpacity>

                {open && (
                  <View style={styles.dropdown}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                      {languages.map(item => (
                        <TouchableOpacity
                          key={item.label}
                          style={styles.dropdownOption}
                          onPress={() => selectLanguage(item)}
                        >
                          <Text style={styles.dropdownOptionText}>{item.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>

              {error ? <Text style={styles.errorText}>{error}</Text> : null}

              <TouchableOpacity style={styles.button} onPress={handleContinue} disabled={loading}>
                {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>CONTINUE</Text>}
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.footerSpacer} />
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>2025 SANA 777. All Rights Reserved.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PersonalDetailsScreen;
