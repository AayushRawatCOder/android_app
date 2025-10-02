import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, Image } from 'react-native';
import { styles } from './GameDetailsScreen.styles';
import { NavigationProps, Game } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';

const GameDetailsScreen: React.FC<NavigationProps> = ({ navigation, route }) => {
  const game: Game = route?.params?.game || {
    name: 'KALYAN MORNING',
    time: '09:30 AM',
    status: 'open',
    result: '124-49-679',
    openTime: '',
    closeTime: '',
  };

  const [selectedBetType, setSelectedBetType] = useState('single');
  const [amount, setAmount] = useState('10');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState<{
    title: string;
    message: string;
    confirmAction?: () => void;
  }>({ title: '', message: '' });

  const betTypes = [
    { id: 'single', name: 'Single Digit', minAmount: 10 },
    { id: 'jodi', name: 'Jodi Digit', minAmount: 10 },
    { id: 'single_pana', name: 'Single Pana', minAmount: 10 },
    { id: 'double_pana', name: 'Double Pana', minAmount: 10 },
  ];

  const quickAmounts = [10, 50, 100, 500, 1000];

  const handleBetTypeSelect = (betType: string) => {
    setSelectedBetType(betType);
  };

  const handleAmountSelect = (selectedAmount: number) => {
    setAmount(selectedAmount.toString());
  };

  const handlePlaceBet = () => {
    if (!amount || parseInt(amount) < 10) {
      setModalContent({
        title: 'Error',
        message: 'Minimum bet amount is ₹10',
      });
      setModalVisible(true);
      return;
    }

    setModalContent({
      title: 'Confirm Bet',
      message: `Place bet of ₹${amount} on ${game.name}?`,
      confirmAction: () => {
        setModalContent({
          title: 'Success',
          message: 'Bet placed successfully!',
        });
        setModalVisible(true);
        setTimeout(() => {
          setModalVisible(false);
          navigation.goBack();
        }, 1500);
      },
    });
    setModalVisible(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return '#4CAF50';
      case 'closed':
      case 'close':
        return '#F44336';
      case 'running':
      case 'betting':
        return '#FF9800';
      default:
        return '#757575';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backButtonIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Game Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.gameInfoCard}>
          <View style={styles.gameHeader}>
            <Text style={styles.gameName} numberOfLines={2} ellipsizeMode="tail">
              {game.name}
            </Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(game.status) }]}>
              <Text style={styles.statusText}>{game.status.toUpperCase()}</Text>
            </View>
          </View>

          <View style={styles.gameDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Market Time:</Text>
              <Text style={styles.detailValue} numberOfLines={2}>
                {game.openTime ? `Open: ${game.openTime} - Close: ${game.closeTime}` : game.time}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Last Result:</Text>
              <Text style={styles.detailValue}>{game.result}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bettingSection}>
          <Text style={styles.sectionTitle}>Select Bet Type</Text>
          <View style={styles.betTypesGrid}>
            {betTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[styles.betTypeCard, selectedBetType === type.id && styles.selectedBetType]}
                onPress={() => handleBetTypeSelect(type.id)}
              >
                <Text
                  style={[styles.betTypeName, selectedBetType === type.id && styles.selectedBetTypeName]}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {type.name}
                </Text>
                <Text
                  style={[styles.betTypeAmount, selectedBetType === type.id && styles.selectedBetTypeAmount]}
                >
                  Min: ₹{type.minAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.sectionTitle}>Bet Amount</Text>
          <View style={styles.quickAmounts}>
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                style={[styles.amountButton, amount === quickAmount.toString() && styles.selectedAmount]}
                onPress={() => handleAmountSelect(quickAmount)}
              >
                <Text
                  style={[styles.amountButtonText, amount === quickAmount.toString() && styles.selectedAmountText]}
                >
                  ₹{quickAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.warningSection}>
          <Text style={styles.warningText}>
            ⚠️ Important: Please bet responsibly. Never bet more than you can afford to lose.
          </Text>
        </View>

        <View style={styles.placeBetSection}>
          <Button
            title={`PLACE BET - ₹${amount}`}
            onPress={handlePlaceBet}
            variant="primary"
            size="large"
            disabled={game.status === 'close' || game.status === 'closed'}
          />
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{modalContent.title}</Text>
            <Text style={styles.modalMessage}>{modalContent.message}</Text>
            <View style={styles.modalButtons}>
              {modalContent.confirmAction ? (
                <>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalCancelButton]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.modalButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalConfirmButton]}
                    onPress={() => {
                      modalContent.confirmAction?.();
                    }}
                  >
                    <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>Confirm</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalConfirmButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>OK</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default GameDetailsScreen;