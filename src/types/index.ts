// src/types/index.ts - Updated with all wallet navigation routes
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ViewStyle, TextStyle } from 'react-native';
const navigation = useNavigation();
// Navigation types - Updated to match your complete wallet structure
export interface NavigationProps {
  navigation: any;
  route?: any;
}

// Complete Navigation param list for type safety
export type RootStackParamList = {
  // Authentication Flow
  Landing: undefined;
  Login: undefined;
  SignUp: undefined;
  OTP: undefined;
  PersonalDetails: undefined;
  SetMPIN: undefined;
  LoginWithMPIN: undefined;
  ChangeMPIN: undefined;
  Success: {
    type?: 'signup' | 'offline' | 'error';
    message?: string;
  };

  // Main App
  MainTabs: undefined;
  GameDetails: {
    game?: any;
    gameId?: string;
  };
  Settings: undefined;

  // Original Wallet Screens
  AddFunds: undefined;
  Withdraw: undefined;
  PaymentSuccess: {
    amount?: string;
    paymentMethod?: string;
  };

  // Withdrawal Flow Screens
  WithdrawPolicy: undefined;
  WithdrawFundMain: undefined;
  WithdrawalSuccess: {
    amount?: string;
    userName?: string;
    userBalance?: number;
  };
  WithdrawalSuccessModal: {
    amount?: string;
    userName?: string;
    userBalance?: number;
  };
  WithdrawalClosedModal: {
    userName?: string;
    userBalance?: number;
  };

  // Payment Status Modals
  PaymentFailed: {
    userName?: string;
    userBalance?: number;
  };
  PaymentProcessing: {
    userName?: string;
    userBalance?: number;
  };

  // Bank Management Screens
  AddBank: undefined;
  EnhancedAddBank: undefined;
  BankAddedSuccess: undefined;
  SelectBankAccount: undefined;
  NoBankAdded: {
    userName?: string;
    userBalance?: number;
  };

  // History Screens
  BankDetailsHistory: undefined;
  EmptyBankHistory: undefined;
  DepositHistory: undefined;
  EmptyDepositHistory: undefined;
  WithdrawalHistory: undefined;
  EmptyWithdrawalHistory: undefined;
};

// User types
export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  balance: number;
  isVerified: boolean;
}

// Game types
export interface Game {
  id: string;
  name: string;
  time: string;
  status: 'open' | 'close' | 'betting';
  result?: string;
  openTime: string;
  closeTime: string;
  nextDraw?: string;
}

// Bet types
export interface Bet {
  id: string;
  gameId: string;
  gameName: string;
  betType: string;
  numbers: string;
  amount: number;
  status: 'pending' | 'win' | 'loss';
  createdAt: string;
}

// Wallet types - New types for wallet functionality
export interface BankAccount {
  id: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  branchName?: string;
  bankState?: string;
  bankCity?: string;
  isActive: boolean;
  isVerified: boolean;
  dateAdded: string;
}

export interface DepositTransaction {
  id: string;
  orderId: string;
  amount: number;
  requestType: string;
  depositMode: string;
  status: 'success' | 'failed' | 'processing' | 'pending';
  dateTime: string;
}

export interface WithdrawalTransaction {
  id: string;
  withdrawalId: string;
  amount: number;
  requestType: string;
  withdrawalMode: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  status: 'success' | 'declined' | 'pending';
  dateTime: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Component prop types
export interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'numeric' | 'phone-pad' | 'email-address';
  error?: string;
  disabled?: boolean;
}

// Form Data Types
export interface LoginFormData {
  phone: string;
  password: string;
}

export interface SignupFormData {
  name: string;
  phone: string;
  email?: string;
  password: string;
  confirmPassword: string;
}

export interface PersonalDetailsFormData {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  state: string;
  city: string;
}

export interface AddBankFormData {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName?: string;
  branchName?: string;
  bankState?: string;
  bankCity?: string;
}

// Modal Props for Wallet Screens
export interface WalletModalProps {
  visible: boolean;
  onClose: () => void;
  userBalance?: number;
  userName?: string;
}