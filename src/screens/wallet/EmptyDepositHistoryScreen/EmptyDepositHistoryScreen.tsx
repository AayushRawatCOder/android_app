// src/screens/wallet/EmptyDepositHistoryScreen/EmptyDepositHistoryScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { styles } from './EmptyDepositHistoryScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

const EmptyDepositHistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>DEPOSIT HISTORY</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.emptyStateContainer}>
          <View style={styles.iconContainer}>
            <Text style={styles.infoIcon}>ℹ️</Text>
          </View>
          <Text style={styles.emptyStateText}>No Deposit History Found</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EmptyDepositHistoryScreen;