// src/screens/wallet/EmptyBankHistoryScreen/EmptyBankHistoryScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { styles } from './EmptyBankHistoryScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
const EmptyBankHistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>BANK DETAILS HISTORY</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.emptyStateContainer}>
          <View style={styles.iconContainer}>
            <Text style={styles.infoIcon}>ℹ️</Text>
          </View>
          <Text style={styles.emptyStateText}>No Bank Detail History Found</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EmptyBankHistoryScreen;