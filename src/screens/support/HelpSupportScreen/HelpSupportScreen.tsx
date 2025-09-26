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
      image: require('../../../assets/icons/call-incoming.png'),
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('CallSupport'),
    },
    {
      id: 'whatsappChat',
      title: 'WhatsApp Chat',
      subtitle: "Send us a message on WhatsApp - we'll reply shortly",
      image: require('../../../assets/icons/whatsapp.png'),
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('ChatSupport'),
    },
    {
      id: 'liveChat',
      title: 'Live Chat',
      subtitle: 'Chat in real time with a real support agent',
      image: require('../../../assets/icons/messages-2.png'),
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
      <View
        style={[
          styles.optionIcon,
          { backgroundColor: option.backgroundColor },
        ]}
      >
        <Image
          source={option.image}
          style={styles.optionImage}
          resizeMode="contain"
        />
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>HELP & SUPPORT</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Illustration (PNG instead of SVG) */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../../../assets/images/SupportTeamIllustration-1.png')}
            style={{ width: 220, height: 220 }}
            resizeMode="contain"
          />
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
