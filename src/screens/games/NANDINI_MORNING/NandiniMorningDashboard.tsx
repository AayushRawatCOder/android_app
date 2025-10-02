import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './NandiniMorningDashboard.styles.ts';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';
import SingleDigitIcon from '../../../assets/StarlineDashboardIcons/SINGLEDIGIT.png';
import SingleDigitBulkIcon from '../../../assets/StarlineDashboardIcons/SINGLEDIGITBULK.png';
import SinglePanaIcon from '../../../assets/StarlineDashboardIcons/SINGLEPANA.png';
import SinglePanaBulkIcon from '../../../assets/StarlineDashboardIcons/SINGLEPANABULK.png';
import DoublePanaIcon from '../../../assets/StarlineDashboardIcons/DOUBLEPANA.png';
import DoublePanaBulkIcon from '../../../assets/StarlineDashboardIcons/DOUBLEPANABULK.png';
import TriplePanaIcon from '../../../assets/StarlineDashboardIcons/TRIPLEPANA.png';
import SPMotorIcon from '../../../assets/StarlineDashboardIcons/SPMOTOR.png';
import DPMotorIcon from '../../../assets/StarlineDashboardIcons/DPMOTOR.png';
import OddEvenIcon from '../../../assets/StarlineDashboardIcons/ODDEVEN.png';
import SPDPTPIcon from '../../../assets/StarlineDashboardIcons/SPDPTP.png';
import TwoDigitPanelIcon from '../../../assets/StarlineDashboardIcons/TWODIGITPANAL.png';
import PanelGroupIcon from '../../../assets/StarlineDashboardIcons/PANALGROUP.png';
import MirrorDigitIcon from '../../../assets/StarlineDashboardIcons/MIRRORDIGIT.png';
import ChoicePanaSPDPIcon from '../../../assets/StarlineDashboardIcons/CHOISEPANASPDP.png';

const NandiniMorningDashboard = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const options = [
    { id: 1, title: 'Single Digit', screen: 'NandiniMorningSingleDigitScreen', icon: SingleDigitIcon },
    { id: 2, title: 'Digit Type Bulk', screen: 'NandiniMorningSingleDigitBulkScreen', icon: SingleDigitBulkIcon },
    { id: 3, title: 'Jodi Digit', screen: 'JodiDigitScreen', icon: SinglePanaIcon },
    { id: 4, title: 'Jodi Digit Bulk', screen: 'JodiDigitBulkScreen', icon: SinglePanaBulkIcon },
    { id: 5, title: 'Group Jodi', screen: 'GroupJodiScreen', icon: DoublePanaIcon },
    { id: 6, title: 'Digit Based Jodi', screen: 'DigitBasedJodiScreen', icon: DoublePanaBulkIcon },
    { id: 7, title: 'SP', screen: 'SPScreen', icon: SPDPTPIcon },
    { id: 8, title: 'SP Motor', screen: 'SPMotorScreen', icon: SPMotorIcon },
    { id: 9, title: 'DP', screen: 'DPScreen', icon: SPDPTPIcon },
    { id: 10, title: 'DP Motor', screen: 'DPMotorScreen', icon: DPMotorIcon },
    { id: 11, title: 'TP', screen: 'TPScreen', icon: SPDPTPIcon },
    { id: 12, title: 'TP Motor', screen: 'TPMotorScreen', icon: DPMotorIcon },
    { id: 13, title: 'Half Red Jodi', screen: 'HalfRedJodiScreen', icon: SinglePanaIcon },
    { id: 14, title: 'Triple Panna Bulk', screen: 'TriplePannaBulkScreen', icon: TriplePanaIcon },
    { id: 15, title: 'Full Red Jodi', screen: 'FullRedJodiScreen', icon: DoublePanaIcon },
    { id: 16, title: 'Half Sangam', screen: 'HalfSangamScreen', icon: SinglePanaBulkIcon },
    { id: 17, title: 'Odd / Even', screen: 'OddEvenScreen', icon: OddEvenIcon },
    { id: 18, title: 'Full Sangam', screen: 'FullSangamScreen', icon: DoublePanaBulkIcon },
    { id: 19, title: 'Choice Panna', screen: 'ChoicePannaScreen', icon: ChoicePanaSPDPIcon },
    { id: 20, title: 'Triple Panna Motor', screen: 'TriplePannaMotorScreen', icon: TriplePanaIcon },
    { id: 21, title: 'CP Motor', screen: 'CPMotorScreen', icon: ChoicePanaSPDPIcon },
    { id: 22, title: 'Cycle Panna', screen: 'CyclePannaScreen', icon: TwoDigitPanelIcon },
    { id: 23, title: 'How to play 8', screen: 'HowToPlay8Screen', icon: MirrorDigitIcon },
    { id: 24, title: 'Panna Group', screen: 'PannaGroupScreen', icon: PanelGroupIcon },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Image source={backarrow} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>NANDINI MORNINIG DASHBOARD</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gridContainer}>
            {options.map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={styles.optionCard}
                onPress={() => navigation.navigate(opt.screen)}
                activeOpacity={0.7}
              >
                <View style={styles.iconCircle}>
                  <View style={styles.innerCircle}>
                    <Image source={opt.icon} style={{ width: 28, height: 28, resizeMode: 'contain'}} />
                  </View>
                </View>
                <Text style={styles.optionTitle}>{opt.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default NandiniMorningDashboard;