// src/screens/support/HelpSupportScreen/HelpSupportScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './HelpSupportScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

const HelpSupportScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const supportOptions = [
    {
      id: 'callUs',
      title: 'Call US',
      subtitle: 'Talk directly with our support team for quick assistance',
      icon: '📞',
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('CallSupport'),
    },
    {
      id: 'whatsappChat',
      title: 'WhatsApp Chat',
      subtitle: 'Send us a message on WhatsApp - we\'ll reply shortly',
      icon: '💬',
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('ChatSupport'),
    },
    {
      id: 'liveChat',
      title: 'Live Chat',
      subtitle: 'Chat in real time with a real support agent',
      icon: '💬',
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('ChatSupport'),
    },
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const renderSupportOption = (option: any) => (
    <TouchableOpacity
      key={option.id}
      style={styles.optionCard}
      onPress={option.onPress}
    >
      <View style={[styles.optionIcon, { backgroundColor: option.backgroundColor }]}>
        <Text style={styles.optionIconText}>{option.icon}</Text>
      </View>
      <View style={styles.optionContent}>
        <Text style={styles.optionTitle}>{option.title}</Text>
        <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
      </View>
      <View style={styles.arrowContainer}>
        <Text style={styles.arrowIcon}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>HELP & SUPPORT</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationPlaceholder}>
            <Text style={styles.illustrationIcon}>🎧</Text>
            <Text style={styles.illustrationText}>📞</Text>
            <Text style={styles.illustrationPerson}>👨‍💻</Text>
          </View>
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Need Help?</Text>
        </View>

        <View style={styles.optionsContainer}>
          {supportOptions.map(renderSupportOption)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpSupportScreen;