// App.tsx - Corrected imports
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar, Platform } from 'react-native';

// Auth Screens
import LandingScreen from './src/screens/auth/LandingScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import SignupScreen from './src/screens/auth/SignupScreen';
import OTPScreen from './src/screens/auth/OTPScreen';
import PersonalDetailsScreen from './src/screens/auth/PersonalDetailsScreen';
import SetMPINScreen from './src/screens/auth/SetMPINScreen';
import LoginWithMPINScreen from './src/screens/auth/LoginWithMPINScreen';
import ChangeMPINScreen from './src/screens/auth/ChangeMPINScreen';
import SuccessScreen from './src/screens/auth/SuccessScreen';

// Main Tab Navigator
import MainTabNavigator from './src/navigation/MainTabNavigator';

// Original Wallet Screens
import AddFundsScreen from './src/screens/wallet/AddFundsScreen';
import WithdrawScreen from './src/screens/wallet/WithdrawScreen';
import PaymentSuccessScreen from './src/screens/wallet/PaymentSuccessScreen';

// Withdrawal Flow Screens
import WithdrawPolicyScreen from './src/screens/wallet/WithdrawPolicyScreen';
import WithdrawFundMainScreen from './src/screens/wallet/WithdrawFundMainScreen';
import WithdrawalSuccessScreen from './src/screens/wallet/WithdrawalSuccessScreen';
import WithdrawalSuccessModal from './src/screens/wallet/WithdrawalSuccessModal';
import WithdrawalClosedModal from './src/screens/wallet/WithdrawalClosedModal';

// Payment Status Modals
import PaymentFailedScreen from './src/screens/wallet/PaymentFailedScreen';
import PaymentProcessingScreen from './src/screens/wallet/PaymentProcessingScreen';

// Bank Management Screens
import AddBankScreen from './src/screens/wallet/AddBankScreen';
import EnhancedAddBankScreen from './src/screens/wallet/EnhancedAddBankScreen';
import BankAddedSuccessScreen from './src/screens/wallet/BankAddedSuccessScreen';
import SelectBankAccountScreen from './src/screens/wallet/SelectBankAccountScreen';
import NoBankAddedScreen from './src/screens/wallet/NoBankAddedScreen';

// History Screens
import BankDetailsHistoryScreen from './src/screens/wallet/BankDetailsHistoryScreen';
import EmptyBankHistoryScreen from './src/screens/wallet/EmptyBankHistoryScreen';
import DepositHistoryScreen from './src/screens/wallet/DepositHistoryScreen';
import EmptyDepositHistoryScreen from './src/screens/wallet/EmptyDepositHistoryScreen';
import WithdrawalHistoryScreen from './src/screens/wallet/WithdrawalHistoryScreen';
import EmptyWithdrawalHistoryScreen from './src/screens/wallet/EmptyWithdrawalHistoryScreen';

// Help & Support Screens
import HelpSupportScreen from './src/screens/support/HelpSupportScreen';
import HelpTypeSelectionModal from './src/screens/support/HelpTypeSelectionModal';
import CallSupportScreen from './src/screens/support/CallSupportScreen';
import CallingScreen from './src/screens/support/CallingScreen';
import ChatSupportScreen from './src/screens/support/ChatSupportScreen';
import VoiceRecordingChatScreen from './src/screens/support/VoiceRecordingChatScreen';
import ChatAttachmentScreen from './src/screens/support/ChatAttachmentScreen';

// Profile Screens
import ProfileScreen from './src/screens/profile/ProfileScreen';
import HowToPlayScreen from './src/screens/profile/HowToPlayScreen';
import ChartsScreen from './src/screens/profile/ChartsScreen';
import MarketChart from './src/screens/profile/ChartsScreen/MarketChart';
import StarlineChart from './src/screens/profile/ChartsScreen/StarlineChart';
import JackpotChart from './src/screens/profile/ChartsScreen/JackpotChart';
import DigitOneChart from './src/screens/profile/ChartsScreen/DigitOneChart';
import AboutScreen from './src/screens/profile/AboutScreen';
import EnhancedOffersScreen from './src/screens/profile/EnhancedOffersScreen';
import FeedbackScreen from './src/screens/profile/FeedbackScreen';
import GameRateScreen from './src/screens/profile/GameRateScreen';
import MarketRateScreen from './src/screens/profile/GameRateScreen/MarketRateScreen';
import StarlineRateScreen from './src/screens/profile/GameRateScreen/StarlineRateScreen';
import JackpotRateScreen from './src/screens/profile/GameRateScreen/JackpotRateScreen';
import DigitOneRateScreen from './src/screens/profile/GameRateScreen/DigitOneRateScreen';
import NotificationsScreen from './src/screens/profile/NotificationsScreen';
import OffersScreen from './src/screens/profile/OffersScreen';
import ReferEarnScreen from './src/screens/profile/ReferEarnScreen';
import SetReminderScreen from './src/screens/profile/SetReminderScreen';
import SettingsScreen from './src/screens/profile/SettingsScreen';
import NewSettingScreen from './src/screens/profile/NewSettingScreen';
import DigitOneDashboard from './src/screens/profile/DigitOneDashboard';
import TimeSlotDashboard from './src/screens/profile/DigitOneDashboard/TimeSlotDashboard';
import SingleDigitScreen from './src/screens/profile/DigitOneDashboard/SingleDigitScreen';
import SingleDigitBulkScreen from './src/screens/profile/DigitOneDashboard/SingleDigitBulkScreen';
import OddEvenScreen from './src/screens/profile/DigitOneDashboard/OddEvenScreen';
import LanguageScreen from './src/screens/profile/LanguageScreen/LanguageScreen';
import SidebarMenuScreen from './src/screens/profile/SidebarMenuScreen';
import TermsConditionsScreen from './src/screens/profile/TermsConditionsScreen';
import VIPRewardsScreen from './src/screens/profile/VIPRewardsScreen';

// Other Screens
import GameDetailsScreen from './src/screens/games/GameDetailsScreen';
import BidHistoryScreen from './src/screens/mybids/BidHistoryScreen/BidHistoryScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MarketResultHistory from './src/screens/mybids/MarketResultHistory/MarketResultHistory';
import DigitOneResultHistory from './src/screens/mybids/DigitOneResultHistory/DigitOneResultHistory';
import JackpotResultHistory from './src/screens/mybids/JackpotResultHistory/JackpotResultHistory';
import StarlineResultHistory from './src/screens/mybids/StarlineResultHistory/StarlineResultHistory';
import HelpSupportScreen2 from './src/screens/support/HelpSupportScreen/HelpSupportScreen2';
import JackportDashboard from './src/screens/profile/JackportDashboard';
import JackpotTimeSlotDashboard from './src/screens/profile/JackportDashboard/JackpotTimeSlotDashboard';
import JodiDigitScreen from './src/screens/profile/JackportDashboard/JodiDigitScreen';
import JodiDigitBulkScreen from './src/screens/profile/JackportDashboard/JodiDigitBulkScreen';
import GroupJodiScreen from './src/screens/profile/JackportDashboard/GroupJodi';
import HalfRedJodiScreen from './src/screens/profile/JackportDashboard/HalfRedJodiScreen';
import FullRedJodiScreen from './src/screens/profile/JackportDashboard/FullRedJodiScreen';
import StarlineDashboard from './src/screens/profile/StarlineDashboard';
import StarlineTimeSlotDashboard from './src/screens/profile/StarlineDashboard/StarlineTimeSlotDashboard';
import StarlineSingleDigitScreen from './src/screens/profile/StarlineDashboard/StarlineSingleDigitScreen';
import StarlineSingleDigitBulkScreen from './src/screens/profile/StarlineDashboard/StarlineSingleDigitBulkScreen';
import StarlineSinglePanaScreen from './src/screens/profile/StarlineDashboard/StarlineSinglePanaScreen';
import StarlineSinglePanaBulkScreen from './src/screens/profile/StarlineDashboard/StarlineSinglePanaBulkScreen';
import StarlineDoublePanaScreen from './src/screens/profile/StarlineDashboard/StarlineDoublePanaScreen';
import StarlineDoublePanaBulkScreen from './src/screens/profile/StarlineDashboard/StarlineDoublePanaBulkScreen';
import StarlineTriplePanaScreen from './src/screens/profile/StarlineDashboard/StarlineTriplePanaScreen';
import StarlineTriplePanaBulkScreen from './src/screens/profile/StarlineDashboard/StarlineTriplePanaBulkScreen';
import StarlineSPMotorScreen from './src/screens/profile/StarlineDashboard/StarlineSPMotorScreen';
import StarlineDPMotorScreen from './src/screens/profile/StarlineDashboard/StarlineDPMotorScreen';
import StarlineOddEvenScreen from './src/screens/profile/StarlineDashboard/StarlineOddEvenScreen';
import StarlineSPDPTPScreen from './src/screens/profile/StarlineDashboard/StarlineSPDPTPScreen';
import StarlineTwoDigitPanelScreen from './src/screens/profile/StarlineDashboard/StarlineTwoDigitPanelScreen';
import StarlinePanelGroupScreen from './src/screens/profile/StarlineDashboard/StarlinePanelGroupScreen';
import StarlineMirrorDigitScreen from './src/screens/profile/StarlineDashboard/StarlineMirrorDigitScreen';
import NandiniMorningDashboard from './src/screens/games/NANDINI_MORNING';
import DigitOneSingleDigitScreen from './src/screens/profile/DigitOneDashboard/SingleDigitScreen';
import DigitOneSingleDigitBulkScreen from './src/screens/profile/DigitOneDashboard/SingleDigitBulkScreen';
import DigitOneOddEvenScreen from './src/screens/profile/DigitOneDashboard/OddEvenScreen';
import NandiniMorningSingleDigitScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningSingleDigitScreen';
import NandiniMorningSingleDigitBulkScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningSingleDigitBulkScreen';
import PassbookScreen from './src/screens/passbook/PassbookScreen';

import NandiniMorningScreenJodiScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningScreenJodiScreen';
import NandiniMorningJodiBulkScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningJodiBulkScreen';
import NandiniMorningSinglePanaScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningSinglePanaScreen';
import NandiniMorningSinglePanelBulkScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningSinglePanelBulkScreen';
import NandiniMorningDoublePannaScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningDoublePannaScreen';
import NandiniMorningDoublePannaBulkScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningDoublePannaBulkScreen';
import NandiniMorningTriplePannaScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningTriplePannaScreen';
import NandiniMorningTriplePannaBulkScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningTriplePannaBulkScreen';
import NandiniMorningDPMotorScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningDPMotorScreen';
import NandiniMorningSPMotorScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningSPMotorScreen';
import NandiniMorningGroupJodiScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningGroupJodiScreen';
import NandiniMorningOddEvenScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningOddEvenScreen';
import NandiniMorningChoicePanaScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningChoicePanaScreen';
import NandiniMorningSPDPTPTPScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningSPDPTPTPScreen';
import NandiniMorningOTCDigitScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningOTCDigitScreen';
import NandiniMorningDigitBasedJodiScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningDigitBasedJodiScreen';
import NandiniMorningTwoDigitPanelScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningTwoDigitPanelScreen';
import NandiniMorningPanelGroupScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningPanelGroupScreen';
import NandiniMorningMirrorDigitScreen from './src/screens/games/NANDINI_MORNING/NandiniMorningMirrorDigitScreen';


// CORRECTED: Fix the import path for BidHistoryScreen

const Stack = createStackNavigator();

const App: React.FC = () => {
  return (
    <>
      <SafeAreaProvider>
        <StatusBar
          backgroundColor="transparent"
          barStyle="dark-content"
          translucent={true}
        />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Landing"
            screenOptions={{
              headerShown: false,
              cardStyle: { backgroundColor: '#FFFFFF' },
            }}
          >
            {/* Authentication Flow */}
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignupScreen} />
            <Stack.Screen name="OTP" component={OTPScreen} />
            <Stack.Screen
              name="PersonalDetails"
              component={PersonalDetailsScreen}
            />
            <Stack.Screen name="SetMPIN" component={SetMPINScreen} />
            <Stack.Screen
              name="LoginWithMPINScreen"
              component={LoginWithMPINScreen}
            />
            <Stack.Screen name="ChangeMPIN" component={ChangeMPINScreen} />
            <Stack.Screen
              name="Success"
              component={SuccessScreen}
              options={{ gestureEnabled: false }}
            />

            {/* Main App with Bottom Tabs */}
            <Stack.Screen name="MainTabs" component={MainTabNavigator} />

            {/* Original Wallet Screens */}
            <Stack.Screen
              name="AddFunds"
              component={AddFundsScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="Withdraw"
              component={WithdrawScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="PaymentSuccess"
              component={PaymentSuccessScreen}
              options={{ presentation: 'modal' }}
            />

            {/* Withdrawal Flow Screens */}
            <Stack.Screen
              name="WithdrawPolicy"
              component={WithdrawPolicyScreen}
            />
            <Stack.Screen
              name="WithdrawFundMainScreen"
              component={WithdrawFundMainScreen}
            />
            <Stack.Screen
              name="WithdrawalSuccess"
              component={WithdrawalSuccessScreen}
            />
            <Stack.Screen
              name="WithdrawalSuccessModal"
              component={WithdrawalSuccessModal}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="WithdrawalClosedModal"
              component={WithdrawalClosedModal}
              options={{ presentation: 'modal' }}
            />

            {/* Payment Status Modals */}
            <Stack.Screen
              name="PaymentFailed"
              component={PaymentFailedScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="PaymentProcessing"
              component={PaymentProcessingScreen}
              options={{ presentation: 'modal' }}
            />

            {/* Bank Management Screens */}
            <Stack.Screen name="AddBank" component={AddBankScreen} />
            <Stack.Screen
              name="EnhancedAddBank"
              component={EnhancedAddBankScreen}
            />
            <Stack.Screen
              name="BankAddedSuccess"
              component={BankAddedSuccessScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="SelectBankAccount"
              component={SelectBankAccountScreen}
            />
            <Stack.Screen
              name="NoBankAdded"
              component={NoBankAddedScreen}
              options={{ presentation: 'modal' }}
            />

            {/* History Screens */}
            <Stack.Screen
              name="BankDetailsHistory"
              component={BankDetailsHistoryScreen}
            />
            <Stack.Screen
              name="EmptyBankHistory"
              component={EmptyBankHistoryScreen}
            />
            <Stack.Screen
              name="DepositHistory"
              component={DepositHistoryScreen}
            />
            <Stack.Screen
              name="EmptyDepositHistory"
              component={EmptyDepositHistoryScreen}
            />
            <Stack.Screen
              name="WithdrawalHistory"
              component={WithdrawalHistoryScreen}
            />
            <Stack.Screen
              name="EmptyWithdrawalHistory"
              component={EmptyWithdrawalHistoryScreen}
            />

            {/* Help & Support Screens */}
            <Stack.Screen name="HelpSupportScreen" component={HelpSupportScreen} />
            <Stack.Screen name="HelpSupportScreen2" component={HelpSupportScreen2} />
            <Stack.Screen
              name="HelpTypeSelection"
              component={HelpTypeSelectionModal}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen name="CallSupport" component={CallSupportScreen} />
            <Stack.Screen
              name="CallingScreen"
              component={CallingScreen}
              options={{ presentation: 'fullScreenModal' }}
            />
            <Stack.Screen name="ChatSupport" component={ChatSupportScreen} />
            <Stack.Screen
              name="VoiceRecordingChat"
              component={VoiceRecordingChatScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="ChatAttachment"
              component={ChatAttachmentScreen}
            />

            {/* Profile Screens */}
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen
              name="HowToPlayScreen"
              component={HowToPlayScreen}
              // options={{ title: 'How to Play' }}
            />
            <Stack.Screen name="ChartsScreen" component={ChartsScreen} />
            {/* <Stack.Screen name="ChartsScreen" component={ChartsScreen} /> */}
            <Stack.Screen name="MarketChart" component={MarketChart} />
            <Stack.Screen name="StarlineChart" component={StarlineChart} />
            <Stack.Screen name="JackpotChart" component={JackpotChart} />
            <Stack.Screen name="DigitOneChart" component={DigitOneChart} />
            <Stack.Screen name="AboutScreen" component={AboutScreen} />
            <Stack.Screen
              name="EnhancedOffersScreen"
              component={EnhancedOffersScreen}
            />
            <Stack.Screen name="FeedbackScreen" component={FeedbackScreen} />
            <Stack.Screen name="GameRateScreen" component={GameRateScreen} />
            <Stack.Screen
              name="MarketRateScreen"
              component={MarketRateScreen}
            />
            <Stack.Screen
              name="StarlineRateScreen"
              component={StarlineRateScreen}
            />
            <Stack.Screen
              name="JackpotRateScreen"
              component={JackpotRateScreen}
            />
            <Stack.Screen
              name="DigitOneRateScreen"
              component={DigitOneRateScreen}
            />
            <Stack.Screen
              name="NotificationsScreen"
              component={NotificationsScreen}
            />
            <Stack.Screen name="OffersScreen" component={OffersScreen} />
            <Stack.Screen name="ReferEarnScreen" component={ReferEarnScreen} />
            <Stack.Screen
              name="SetReminderScreen"
              component={SetReminderScreen}
            />
            <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
            <Stack.Screen
              name="NewSettingScreen"
              component={NewSettingScreen}
            />
            <Stack.Screen
              name="NandiniMorningDashboard"
              component={NandiniMorningDashboard}
            />
            <Stack.Screen
              name="NandiniMorningSingleDigitScreen"
              component={NandiniMorningSingleDigitScreen}
            />
            <Stack.Screen
              name="NandiniMorningSingleDigitBulkScreen"
              component={NandiniMorningSingleDigitBulkScreen}
            />
            <Stack.Screen
              name="NandiniMorningScreenJodiScreen"
              component={NandiniMorningScreenJodiScreen}
            />
            <Stack.Screen
              name="NandiniMorningJodiBulkScreen"
              component={NandiniMorningJodiBulkScreen}
            />
            <Stack.Screen
              name="NandiniMorningSinglePanaScreen"
              component={NandiniMorningSinglePanaScreen}
            />
            <Stack.Screen
              name="NandiniMorningSinglePanelBulkScreen"
              component={NandiniMorningSinglePanelBulkScreen}
            />
            <Stack.Screen
              name="NandiniMorningDoublePannaScreen"
              component={NandiniMorningDoublePannaScreen}
            />
            <Stack.Screen
              name="NandiniMorningDoublePannaBulkScreen"
              component={NandiniMorningDoublePannaBulkScreen}
            />
            <Stack.Screen
              name="NandiniMorningTriplePannaScreen"
              component={NandiniMorningTriplePannaScreen}
            />
            <Stack.Screen
              name="NandiniMorningTriplePannaBulkScreen"
              component={NandiniMorningTriplePannaBulkScreen}
            />
            <Stack.Screen
              name="NandiniMorningSPMotorScreen"
              component={NandiniMorningSPMotorScreen}
            />
            <Stack.Screen
              name="NandiniMorningDPMotorScreen"
              component={NandiniMorningDPMotorScreen}
            />
            <Stack.Screen
              name="NandiniMorningGroupJodiScreen"
              component={NandiniMorningGroupJodiScreen}
            />
            <Stack.Screen
              name="NandiniMorningOddEvenScreen"
              component={NandiniMorningOddEvenScreen}
            />
            <Stack.Screen
              name="NandiniMorningChoicePanaScreen"
              component={NandiniMorningChoicePanaScreen}
            />
            <Stack.Screen
              name="NandiniMorningSPDPTPTPScreen"
              component={NandiniMorningSPDPTPTPScreen}
            />
            <Stack.Screen
              name="NandiniMorningOTCDigitScreen"
              component={NandiniMorningOTCDigitScreen}
            />
            <Stack.Screen
              name="NandiniMorningDigitBasedJodiScreen"
              component={NandiniMorningDigitBasedJodiScreen}
            />
            <Stack.Screen
              name="NandiniMorningTwoDigitPanelScreen"
              component={NandiniMorningTwoDigitPanelScreen}
            />
            <Stack.Screen
              name="NandiniMorningPanelGroupScreen"
              component={NandiniMorningPanelGroupScreen}
            />
            <Stack.Screen
              name="NandiniMorningMirrorDigitScreen"
              component={NandiniMorningMirrorDigitScreen}
            />
            <Stack.Screen
              name="DigitOneDashboard"
              component={DigitOneDashboard}
            />
            <Stack.Screen
              name="StarlineDashboard"
              component={StarlineDashboard}
            />
            <Stack.Screen
              name="StarlineTimeSlotDashboard"
              component={StarlineTimeSlotDashboard}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineSingleDigitScreen"
              component={StarlineSingleDigitScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineSingleDigitBulkScreen"
              component={StarlineSingleDigitBulkScreen}
              options={{ headerShown: false }}
            />

            <Stack.Screen
              name="StarlineSinglePanaScreen"
              component={StarlineSinglePanaScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineSinglePanaBulkScreen"
              component={StarlineSinglePanaBulkScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineDoublePanaScreen"
              component={StarlineDoublePanaScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineDoublePanaBulkScreen"
              component={StarlineDoublePanaBulkScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineTriplePanaScreen"
              component={StarlineTriplePanaScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineTriplePanaBulkScreen"
              component={StarlineTriplePanaBulkScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineSPMotorScreen"
              component={StarlineSPMotorScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineDPMotorScreen"
              component={StarlineDPMotorScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineOddEvenScreen"
              component={StarlineOddEvenScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineSPDPTPScreen"
              component={StarlineSPDPTPScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineTwoDigitPanelScreen"
              component={StarlineTwoDigitPanelScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlinePanelGroupScreen"
              component={StarlinePanelGroupScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StarlineMirrorDigitScreen"
              component={StarlineMirrorDigitScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="JackportDashboard"
              component={JackportDashboard}
            />
            <Stack.Screen
              name="JackpotTimeSlotDashboard"
              component={JackpotTimeSlotDashboard}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="JodiDigitScreen"
              component={JodiDigitScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="JodiDigitBulkScreen"
              component={JodiDigitBulkScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="GroupJodiScreen"
              component={GroupJodiScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="HalfRedJodiScreen"
              component={HalfRedJodiScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="FullRedJodiScreen"
              component={FullRedJodiScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="TimeSlotDashboard"
              component={TimeSlotDashboard}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DigitOneSingleDigitScreen"
              component={DigitOneSingleDigitScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DigitOneSingleDigitBulkScreen"
              component={DigitOneSingleDigitBulkScreen} // create similar
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DigitOneOddEvenScreen"
              component={DigitOneOddEvenScreen} // create similar
              options={{ headerShown: false }}
            />

            <Stack.Screen name="LanguageScreen" component={LanguageScreen} />
            <Stack.Screen
              name="SidebarMenuScreen"
              component={SidebarMenuScreen}
            />
            <Stack.Screen
              name="TermsConditionsScreen"
              component={TermsConditionsScreen}
            />
            <Stack.Screen
              name="VIPRewardsScreen"
              component={VIPRewardsScreen}
            />

            {/* Bid Screens */}
            <Stack.Screen
              name="BidHistoryScreen"
              component={BidHistoryScreen}
            />
            <Stack.Screen name="GameDetails" component={GameDetailsScreen} />
            <Stack.Screen
              name="MarketResultHistory"
              component={MarketResultHistory}
            />
            <Stack.Screen
              name="StarlineResultHistory"
              component={StarlineResultHistory}
            />
            <Stack.Screen
              name="JackpotResultHistory"
              component={JackpotResultHistory}
            />
            <Stack.Screen
              name="DigitOneResultHistory"
              component={DigitOneResultHistory}
            />

            {/* passbookScreens */}

            <Stack.Screen name="PassbookScreen" component={PassbookScreen}/>
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </>
  );
};

export default App;
