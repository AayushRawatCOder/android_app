import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './OTPScreen.styles';
import otpicon from '../../../assets/icons/passwordotpverification.png';

type Nav = { navigate: (screen: string, params?: any) => void };
type Route = { params?: { phone?: string } };
type Props = { navigation: Nav; route: Route };

const OTPScreen: React.FC<Props> = ({ navigation }) => {
  const [code, setCode] = useState<string>('');
  const [timer, setTimer] = useState(31);
  const [error, setError] = useState(false);
  const [pulse, setPulse] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const handleVerify = () => {
    if (code.length === 6) {
      // if (code === '111111') {
        navigation.navigate('PersonalDetails');
      } else {
        setError(true);
        setPulse(true);
        setTimeout(() => setPulse(false), 180);
        setCode('');
        inputRef.current?.focus();
      }
    // }
  };

  const handleResend = () => {
    if (timer <= 0) {
      setCode('');
      inputRef.current?.focus();
      setTimer(31);
      setError(false);
      setPulse(false);
    }
  };

  const handleChange = (text: string) => {
    const sanitizedText = text.replace(/\D/g, '').slice(0, 6);
    setCode(sanitizedText);
    setError(false);
    setPulse(false);
  };

  const digits = code.split('');
  while (digits.length < 6) digits.push('');
  const activeIndex = code.length < 6 ? code.length : 5;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'android' ? 'height' : 'padding'}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            {/* <View style={styles.titleIcon} /> */}
            <Image style={styles.titleIcon} source={otpicon}/>
            <Text style={styles.title}>OTP Verification</Text>
          </View>
          <Text style={styles.subtitle}>
            OTP has been sent to your phone number. Please enter it below.
          </Text>
        </View>

        <View
          style={[
            styles.formContainer,
            error && styles.formContainerError,
            pulse && styles.formContainerPulse,
          ]}
        >
          <Text style={[styles.inputLabel, error && styles.inputLabelError]}>
            Enter the 6-digit code
          </Text>
          {error && <Text style={styles.errorText}>Invalid OTP. Please try again.</Text>}

          <View style={[styles.otpWrapper, error && styles.otpWrapperError, pulse && styles.otpWrapperPulse]}>
            <View style={styles.otpContainer}>
              {digits.map((d, i) => {
                const isActive = i === activeIndex && !error;
                return (
                  <View
                    key={i}
                    style={[styles.slot, isActive && styles.slotActive, error && styles.slotError]}
                    accessible
                    accessibilityLabel={`OTP digit ${i + 1}`}
                  >
                    <Text
                      style={[
                        styles.digit,
                        isActive && styles.digitActive,
                        error && styles.digitError,
                        d && styles.digitFilled,
                      ]}
                    >
                      {d}
                    </Text>
                    <View
                      style={[
                        styles.baseline,
                        d ? styles.baselineFilled : styles.baselineMuted,
                        isActive && styles.baselineActive,
                        error && styles.baselineError,
                        pulse && styles.baselinePulse,
                      ]}
                    />
                  </View>
                );
              })}
              <TextInput
                ref={inputRef}
                style={styles.hiddenInput}
                value={code}
                onChangeText={handleChange}
                keyboardType="number-pad"
                maxLength={6}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleVerify}
                blurOnSubmit={false}
                accessibilityLabel="OTP input"
                accessibilityHint="Enter the 6-digit OTP code"
                textContentType="oneTimeCode"
                importantForAutofill="yes"
              />
            </View>
          </View>

          <View className="resend" style={styles.resendRow}>
            <Text style={styles.resendText}>Didn't receive the code?</Text>
            <TouchableOpacity
              onPress={handleResend}
              disabled={timer > 0}
              accessibilityLabel="Resend OTP"
              accessibilityHint={timer > 0 ? 'Wait for timer to resend OTP' : 'Resend OTP code'}
            >
              <Text style={[styles.resendLink, timer > 0 && styles.resendLinkDisabled]}>
                Resend Code
              </Text>
            </TouchableOpacity>
            <Text style={styles.timer}>{timer > 0 ? `00:${String(timer).padStart(2, '0')}` : ''}</Text>
          </View>

          <TouchableOpacity
            style={[styles.button, code.length !== 6 && styles.buttonDisabled]}
            onPress={handleVerify}
            disabled={code.length !== 6}
            accessibilityLabel="Verify OTP"
            accessibilityHint="Press to verify the entered OTP code"
          >
            <Text style={styles.buttonText}>Verify & Proceed</Text>
          </TouchableOpacity>
        </View>
               <View style={styles.footer}>
            <Text style={styles.footerText}>
              For your security, do not share this OTP with anyone.
            </Text>
          </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OTPScreen;
