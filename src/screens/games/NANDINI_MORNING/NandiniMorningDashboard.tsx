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
    // 1st Row
    { id: 1, title: 'Single Digit', screen: 'NandiniMorningSingleDigitScreen', icon: SingleDigitIcon },
    { id: 2, title: 'Single Digit Bulk', screen: 'NandiniMorningSingleDigitBulkScreen', icon: SingleDigitBulkIcon },
    // 2nd Row
    { id: 3, title: 'Jodi Digit', screen: 'NandiniMorningScreenJodiScreen', icon: SinglePanaIcon },
    { id: 4, title: 'Jodi Digit Bulk', screen: 'NandiniMorningJodiBulkScreen', icon: SinglePanaBulkIcon },
    // 3rd Row
    { id: 25, title: 'Single Pana', screen: 'NandiniMorningSinglePanaScreen', icon: SPDPTPIcon },
    { id: 26, title: 'Single Panel Bulk', screen: 'NandiniMorningSinglePanelBulkScreen', icon: SPDPTPIcon },
    // 4th Row
    { id: 27, title: 'Double Panna', screen: 'NandiniMorningDoublePannaScreen', icon: DoublePanaIcon },
    { id: 28, title: 'Double Panna Bulk', screen: 'NandiniMorningDoublePannaBulkScreen', icon: DoublePanaBulkIcon },
    // 5th Row
    { id: 29, title: 'Triple Panna', screen: 'NandiniMorningTriplePannaScreen', icon: SPDPTPIcon },
    { id: 14, title: 'Triple Bulk', screen: 'NandiniMorningTriplePannaBulkScreen', icon: TriplePanaIcon },
    // 6th Row
    { id: 8, title: 'SP Motor', screen: 'NandiniMorningSPMotorScreen', icon: SPMotorIcon },
    { id: 10, title: 'DP Motor', screen: 'NandiniMorningDPMotorScreen', icon: DPMotorIcon },
    // 7th Row
    { id: 5, title: 'Group Jodi', screen: 'NandiniMorningGroupJodiScreen', icon: DoublePanaIcon },
    { id: 17, title: 'Odd Even', screen: 'NandiniMorningOddEvenScreen', icon: OddEvenIcon },
    // 8th Row
    { id: 30, title: 'Choice Panna SP/DP', screen: 'NandiniMorningChoicePanaScreen', icon: ChoicePanaSPDPIcon },
    { id: 31, title: 'SP/DP/TP', screen: 'NandiniMorningSPDPTPTPScreen', icon: SPDPTPIcon },
    // 9th Row
    { id: 32, title: 'OTC Digit', screen: 'NandiniMorningOTCDigitScreen', icon: SingleDigitIcon },
    { id: 6, title: 'Digit Based Jodi', screen: 'NandiniMorningDigitBasedJodiScreen', icon: DoublePanaBulkIcon },
    // 10th Row
    { id: 33, title: 'Two Digit Panel', screen: 'NandiniMorningTwoDigitPanelScreen', icon: TwoDigitPanelIcon },
    { id: 24, title: 'Panel Group', screen: 'NandiniMorningPanelGroupScreen', icon: PanelGroupIcon },
    // 11th Row
    { id: 13, title: 'Half Red Jodi', screen: 'HalfRedJodiScreen', icon: SinglePanaIcon },
    { id: 15, title: 'Full Red Jodi', screen: 'FullRedJodiScreen', icon: DoublePanaIcon },
    // 12th Row
    { id: 34, title: 'Mirror Digit', screen: 'NandiniMorningMirrorDigitScreen', icon: MirrorDigitIcon },
    { id: 35, title: 'Half Sangam A', screen: 'HalfSangamAScreen', icon: SinglePanaBulkIcon },
    // 13th Row
    { id: 36, title: 'Half Sangam B', screen: 'HalfSangamBScreen', icon: SinglePanaBulkIcon },
    { id: 18, title: 'Full Sangam', screen: 'FullSangamScreen', icon: DoublePanaBulkIcon },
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