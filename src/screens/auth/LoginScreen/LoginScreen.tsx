import React, { useState } from 'react';
import { View, Text, TextInput, Alert, Image } from 'react-native';
import { styles } from './LoginScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetOTP = async () => {
    if (!phone) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTPScreen');
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>👤</Text>
          </View>
          <Text style={styles.title}>SIGN UP & LOGIN</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.subtitle}>
            Players You are Welcome in Sana7777
          </Text>

          <View style={styles.inputWrapper}>
            <View style={styles.phoneIconContainer}>
              <Image
                source={require('../../../assets/icons/mobile-2.png')}
                style={styles.phoneIcon}
                resizeMode="contain"
              />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter Mobile Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={10}
              placeholderTextColor="#9E9E9E"
            />
          </View>

          <Button
            title="GET OTP"
            onPress={handleGetOTP}
            loading={loading}
            variant="primary"
            size="large"
          />
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            For your security, do not share this OTP with anyone.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
