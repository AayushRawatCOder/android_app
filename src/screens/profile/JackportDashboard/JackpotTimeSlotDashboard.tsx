// JackpotTimeSlotDashboard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './JackpotTimeSlotDashboard.styles.ts';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

const JackpotTimeSlotDashboard = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { time } = route.params; // coming from DigitOneDashboard

  // Updated options to match the image design
  const options = [
    { 
      id: 1, 
      title: 'Jodi Digit', 
    //   icon: require('../../../assets/icons/jodi-digit.png'), // You'll need to add this icon
      screen: 'JodiDigitScreen' 
    },
    {
      id: 2,
      title: 'Jodi Digit Bulk',
    //   icon: require('../../../assets/icons/jodi-digit-bulk.png'), // You'll need to add this icon
      screen: 'JodiDigitBulkScreen',
    },
    { 
      id: 3, 
      title: 'Group Jodi', 
    //   icon: require('../../../assets/icons/group-jodi.png'), // You'll need to add this icon
      screen: 'GroupJodiScreen' 
    },
    { 
      id: 4, 
      title: 'Digit Based Jodi', 
    //   icon: require('../../../assets/icons/digit-based-jodi.png'), // You'll need to add this icon
      screen: 'DigitBasedJodiScreen' 
    },
    { 
      id: 5, 
      title: 'Half Red Jodi', 
    //   icon: require('../../../assets/icons/half-red-jodi.png'), // You'll need to add this icon
      screen: 'HalfRedJodiScreen' 
    },
    { 
      id: 6, 
      title: 'Full Red Jodi', 
    //   icon: require('../../../assets/icons/full-red-jodi.png'), // You'll need to add this icon
      screen: 'FullRedJodiScreen' 
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Image source={backarrow} style={styles.backText}/>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{time} - DASHBOARD</Text>
          <View style={styles.headerPlaceholder} /> {/* For balanced spacing */}
        </View>

        {/* Options Grid */}
        <ScrollView contentContainerStyle={styles.gridContainer}>
          <View style={styles.grid}>
            {options.map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={styles.card}
                onPress={() => navigation.navigate(opt.screen, { time })}
              >
                <View style={styles.iconContainer}>
                  <Image source={opt.icon} style={styles.icon} />
                </View>
                <Text style={styles.cardText}>{opt.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default JackpotTimeSlotDashboard;