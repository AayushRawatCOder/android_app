// src/screens/auth/LandingScreen/LandingScreen.tsx - Fixed to match Figma design
import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { styles } from './LandingScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const LandingScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.navigate('SignUp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoSana}>SANA</Text>
          <Text style={styles.logo777}>777</Text>
        </View>

        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            Please Wait to Welcomed to SANA777
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="GET START"
            onPress={handleGetStarted}
            variant="primary"
            size="large"
          />
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>18+ Only</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LandingScreen;