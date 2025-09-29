// src/screens/profile/AboutScreen/AboutScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './AboutScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png'

const AboutScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [expandedSection, setExpandedSection] = useState<string>('about');

  const handleBack = () => {
    navigation.goBack();
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? '' : section);
  };

  const aboutSections = [
    {
      id: 'about',
      title: 'About',
      content: `Welcome to SANA777 – India's Trusted Satta Matka Platform

SANA777 is a globally recognized Matka gaming platform, proudly operated under the legal jurisdiction of British Virgin Islands (BVI), United Kingdom. We bring you a secure, transparent, and seamless online Satta Matka experience trusted by thousands of users across India and beyond.

With our operations rooted in international standards, SANA777 is fully authenticated and compliant with global gaming regulations. We are committed to offering a fair and responsible entertainment platform dedicated to fans of traditional Matka games.`
    },
    {
      id: 'whyChoose',
      title: 'Why Choose SANA777?',
      content: `Safe & Secure: Our platform is SSL-encrypted, ensuring all your data and transactions are protected.

Legally Operated from BVI, UK: We follow international gaming protocols and uphold transparency in all dealings.

Authentic Matka Experience: Play popular Matka games like Kalyan, Milan, Rajdhani, and more in real-time.

Instant Withdrawals: Get your winnings credited directly through trusted UPI and banking methods.

Live Results & Fast Updates: Access accurate results and real-time charts without delays.

24/7 Support: Our dedicated customer care team is available around the clock to assist you.`
    },
    {
      id: 'mission',
      title: 'Our Mission',
      content: `To revive and modernize the legacy of Satta Matka with trust, transparency, and technology – making it accessible and enjoyable for every player while maintaining legal integrity and responsible play.`
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>ABOUT</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {aboutSections.map((section) => (
          <View key={section.id} style={styles.sectionContainer}>
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => toggleSection(section.id)}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.expandIcon}>
                {expandedSection === section.id ? '▼' : '▶'}
              </Text>
            </TouchableOpacity>

            {expandedSection === section.id && (
              <View style={styles.sectionContent}>
                <Text style={styles.contentText}>{section.content}</Text>
              </View>
            )}
          </View>
        ))}

        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>SANA777 v1.0.0</Text>
          <Text style={styles.copyrightText}>© 2024 SANA777. All rights reserved.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutScreen;