// src/types/index.ts - Updated with all required types
import { StackNavigationProp } from '@react-navigation/stack';
import { ViewStyle, TextStyle } from 'react-native';

// Navigation types - Updated to match your existing structure
export interface NavigationProps {
  navigation: any;
  route?: any;
}

// Navigation param list for type safety
export type RootStackParamList = {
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
  MainTabs: undefined;
  AddFunds: undefined;
  Withdraw: undefined;
  GameDetails: {
    game?: any;
    gameId?: string;
  };
  Settings: undefined;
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

// Game types - Updated to match your existing structure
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

// Bet types - Updated to match your existing structure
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

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Component prop types - Updated with additional variants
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

// Form Data Types for new auth screens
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