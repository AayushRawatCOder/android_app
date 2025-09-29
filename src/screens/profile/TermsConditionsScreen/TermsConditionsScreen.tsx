// src/screens/profile/TermsConditionsScreen/TermsConditionsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './TermsConditionsScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png'

const TermsConditionsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.backText}>TERMS & CONDITIONS</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.termsSection}>
          <Text style={styles.sectionTitle}>Terms & Conditions</Text>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              Sana777 is only a gaming platform where users can play with Matka numbers.
            </Text>
          </View>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              We do not generate any results ourselves – all results are collected from trusted public sources.
            </Text>
          </View>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              The game is completely based on luck, and outcomes may vary.
            </Text>
          </View>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              Once you place a bet, it cannot be changed or cancelled.
            </Text>
          </View>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              Playing is your personal choice, so always play responsibly.
            </Text>
          </View>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              We are not responsible for any delay or difference in results.
            </Text>
          </View>

          <View style={styles.termItem}>
            <Text style={styles.termBullet}>•</Text>
            <Text style={styles.termText}>
              Only users 18 years and above are allowed to use the app.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TermsConditionsScreen;