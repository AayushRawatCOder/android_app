import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Image,
} from 'react-native';
import { styles } from './FullRedJodiScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import backarrow from '../../../assets/icons/backarrow.png'


const FullRedJodiScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { time } = route.params;
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [points, setPoints] = useState<string>('');
  const [bidOnAllBrackets, setBidOnAllBrackets] = useState<boolean>(false);

  const numbers = [11, 22, 33, 44, 55, 66, 77, 88, 99, 0];

  const handleNumberPress = (number: number) => {
    setSelectedNumbers(prev => {
      if (prev.includes(number)) {
        return prev.filter(n => n !== number);
      } else {
        return [...prev, number];
      }
    });
  };

  const handleSubmit = () => {
    console.log('Selected numbers:', selectedNumbers);
    console.log('Points:', points);
    console.log('Bid on all brackets:', bidOnAllBrackets);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#DC143C" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backArrow}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{time} - FULL RED JODI</Text>
        <View style={styles.timerContainer}>
          <Text style={styles.timerIcon}>₹</Text>
          <Text style={styles.timerText}>100</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Points Section */}
        <View style={styles.pointsSection}>
          <Text style={styles.pointsLabel}>Points</Text>
          <View style={styles.pointsInputRow}>
            <TextInput
              style={styles.pointsInput}
              placeholder="Enter Points"
              value={points}
              onChangeText={setPoints}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setBidOnAllBrackets(!bidOnAllBrackets)}
            >
              <View
                style={[
                  styles.checkbox,
                  bidOnAllBrackets && styles.checkboxChecked,
                ]}
              >
                {bidOnAllBrackets && <Text style={styles.checkboxTick}>✓</Text>}
              </View>
              <Text style={styles.checkboxLabel}>Bid on All Brackets</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Numbers Grid */}
        <View style={styles.numbersGrid}>
          {numbers.map((number, index) => (
            <TouchableOpacity
              key={number}
              style={[
                styles.numberButton,
                selectedNumbers.includes(number) && styles.numberButtonSelected,
                index === numbers.length - 1 && styles.lastNumberButton,
              ]}
              onPress={() => handleNumberPress(number)}
            >
              <Text
                style={[
                  styles.numberText,
                  selectedNumbers.includes(number) && styles.numberTextSelected,
                ]}
              >
                {number < 10 ? `0${number}` : number}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <View style={styles.bottomTabs}>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Bids</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Points</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default FullRedJodiScreen;
