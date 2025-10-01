// TimeSlotDashboard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './TimeSlotDashboard.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

const TimeSlotDashboard = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { time } = route.params; // coming from DigitOneDashboard

  // const options = [
  //   { id: 1, title: 'Single Digit', icon: '⭕', screen: 'SingleDigitScreen' },
  //   {
  //     id: 2,
  //     title: 'Single Digit Bulk',
  //     icon: '⭕',
  //     screen: 'SingleDigitBulkScreen',
  //   },
  //   { id: 3, title: 'Odd Even', icon: '⚽', screen: 'OddEvenScreen' },
  // ];
  const options = [
    { 
        id: 1, 
        title: 'Single Digit', 
        icon: require('../../../assets/icons/smallcircle.filled.circle.png'), 
        screen: 'DigitOneSingleDigitScreen' 
    },
    {
        id: 2,
        title: 'Single Digit Bulk',
        icon: require('../../../assets/icons/smallcircle.filled.circle.fill.png'),
        screen: 'DigitOneSingleDigitBulkScreen',
    },
    { 
        id: 3, 
        title: 'Odd Even', 
        icon: require('../../../assets/icons/Group.png'), 
        screen: 'DigitOneOddEvenScreen' 
    },
];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={backarrow} style={styles.backIcon}/>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{time} - DASHBOARD</Text>
        </View>

        {/* Options */}
        <View style={styles.grid}>
          {options.map(opt => (
            <TouchableOpacity
              key={opt.id}
              style={styles.card}
              onPress={() => navigation.navigate(opt.screen, { time })}
            >
              {/* <Text style={styles.icon}>{opt.icon}</Text> */}
             <View style={styles.iconBackground}>
        <Image source={opt.icon} style={styles.optionIcon} />
      </View>
              <Text style={styles.cardText}>{opt.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TimeSlotDashboard;
