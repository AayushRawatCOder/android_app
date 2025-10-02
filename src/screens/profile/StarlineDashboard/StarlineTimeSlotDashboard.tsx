import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './StarlineTimeSlotDashboard.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonstyles } from './common.style';
import backarrow from '../../../assets/icons/backarrow.png';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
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

const StarlineTimeSlotDashboard = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { time } = route.params;

  const formattedTimeTitle = `${time.toUpperCase()} DASHBOARD`;

  const options = [
    { id: 1, title: 'Single Digit', screen: 'StarlineSingleDigitScreen', icon: SingleDigitIcon },
    { id: 2, title: 'Single Digit Bulk', screen: 'StarlineSingleDigitBulkScreen', icon: SingleDigitBulkIcon },
    { id: 3, title: 'Single Pana', screen: 'StarlineSinglePanaScreen', icon: SinglePanaIcon },
    { id: 4, title: 'Single Pana Bulk', screen: 'StarlineSinglePanaBulkScreen', icon: SinglePanaBulkIcon },
    { id: 5, title: 'Double Pana', screen: 'StarlineDoublePanaScreen', icon: DoublePanaIcon },
    { id: 6, title: 'Double Pana Bulk', screen: 'StarlineDoublePanaBulkScreen', icon: DoublePanaBulkIcon },
    { id: 7, title: 'Triple Pana', screen: 'StarlineTriplePanaScreen', icon: TriplePanaIcon },
    { id: 8, title: 'SP Motor', screen: 'StarlineSPMotorScreen', icon: SPMotorIcon },
    { id: 9, title: 'DP Motor', screen: 'StarlineDPMotorScreen', icon: DPMotorIcon },
    { id: 10, title: 'Odd Even', screen: 'StarlineOddEvenScreen', icon: OddEvenIcon },
    { id: 11, title: 'SP DP TP', screen: 'StarlineSPDPTPScreen', icon: SPDPTPIcon },
    { id: 12, title: 'Two Digit Panel', screen: 'StarlineTwoDigitPanelScreen', icon: TwoDigitPanelIcon },
    { id: 13, title: 'Panel Group', screen: 'StarlinePanelGroupScreen', icon: PanelGroupIcon },
    { id: 14, title: 'Mirror Digit', screen: 'StarlineMirrorDigitScreen', icon: MirrorDigitIcon },
    { id: 15, title: 'Choice Pana SP DP', screen: 'StarlineChoicePanaSPDP', icon: ChoicePanaSPDPIcon },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={commonstyles.header}>
        <View style={commonstyles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={commonstyles.headerIcon}>
            <Image source={backarrow} style={commonstyles.illusImage} />
          </TouchableOpacity>
          <Text style={commonstyles.headerTitle}>TIME SLOT DASHBOARD</Text>
        </View>
        <View style={commonstyles.balanceContainer}>
          <Image source={WalletIcon} style={commonstyles.illusImage2} />
          <Text style={commonstyles.balanceIcon}>₹</Text>
          <Text style={commonstyles.balanceText}>100.0</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              style={styles.card}
              onPress={() => navigation.navigate(opt.screen, { time })}
            >
              <View style={[styles.cardIconContainer, { backgroundColor: '#DC143C', borderColor: '#DC143C' }]}>
                <Image source={opt.icon} style={{ width: 25, height: 25, resizeMode: 'contain'}} />
              </View>
              <Text style={styles.cardText}>{opt.title}</Text>
            </TouchableOpacity>
          ))}
          {options.length % 2 !== 0 && <View style={styles.cardPlaceholder} />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StarlineTimeSlotDashboard;