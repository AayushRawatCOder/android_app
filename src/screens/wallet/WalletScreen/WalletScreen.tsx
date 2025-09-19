// src/screens/wallet/WalletScreen/WalletScreen.tsx
import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './WalletScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const WalletScreen: React.FC<NavigationProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wallet</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceAmount}>₹ 1,250.00</Text>
        </View>

        <View style={styles.quickActions}>
          <Button title="Add Funds" onPress={() => navigation.navigate('AddFunds')} variant="primary" size="medium" />
          <View style={styles.spacing} />
          <Button title="Withdraw" onPress={() => navigation.navigate('Withdraw')} variant="outline" size="medium" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WalletScreen;