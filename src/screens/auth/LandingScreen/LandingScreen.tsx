import React from 'react';
import { View, Text, Image } from 'react-native'; 
import { styles } from './LandingScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import LogoImage from '../../../assets/images/Logo.png'; 

const LandingScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.navigate('SignUp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={LogoImage}
            style={styles.logoImage}
            resizeMode="contain" 
          />
        </View>

        {/* <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            Please Wait to Welcomed to SANA777
          </Text>
        </View> */}

        <View style={styles.buttonContainer}>
          <Button
            title="GET START"
            onPress={handleGetStarted}
            variant="primary"
            size="large"
          />
        </View>

        <View style={styles.footerContainer}>
          {/* <Text style={styles.footerText}>18+ Only</Text> */}
          <Text style={styles.versionText}>Version 1.3.0</Text>
          <Text style={styles.copyrightText}>Copyright © 2025 Sana777 PVT LTD</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LandingScreen;