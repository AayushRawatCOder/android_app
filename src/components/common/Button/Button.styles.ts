// src/components/common/Button/Button.styles.ts - Fixed without color/font/dimension imports
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Base button styles
  button: {
    borderRadius: 8, // dimensions.borderRadius.md
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000', // colors.black
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  // Button variants
  primary: {
    backgroundColor: '#D70F2F', // colors.primary
  },
  secondary: {
    backgroundColor: '#E91E63', // colors.secondary
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#E91E63', // colors.primary
  },
  danger: {
    backgroundColor: '#E91E63', // colors.error
  },

  // Button sizes
  small: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 40,
  },
  medium: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    minHeight: 50,
  },
  large: {
    paddingHorizontal: 32,
    paddingVertical: 18,
    minHeight: 60,
  },

  // Disabled state
  disabled: {
    backgroundColor: '#E0E0E0', // colors.gray300
    shadowOpacity: 0,
    elevation: 0,
  },

  // Base text styles
  text: {
    fontWeight: 'bold', // fonts.weights.bold
    textAlign: 'center',
  },

  // Text variant styles
  primaryText: {
    color: '#FFFFFF', // colors.white
  },
  secondaryText: {
    color: '#FFFFFF', // colors.white
  },
  outlineText: {
    color: '#E91E63', // colors.primary
  },
  dangerText: {
    color: '#FFFFFF', // colors.white
  },

  // Text size styles
  smallText: {
    fontSize: 14, // fonts.sizes.sm
  },
  mediumText: {
    fontSize: 16, // fonts.sizes.md
  },
  largeText: {
    fontSize: 18, // fonts.sizes.lg
  },

  // Disabled text
  disabledText: {
    color: '#BDBDBD', // colors.textDisabled
  },
});