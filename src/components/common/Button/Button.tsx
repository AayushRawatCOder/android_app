// src/components/common/Button/Button.tsx - Fixed without colors import
import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { styles } from './Button.styles';
import { ButtonProps } from '../../../types';

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
}) => {
  const getButtonStyle = (): ViewStyle[] => {
    const buttonStyles: ViewStyle[] = [
      styles.button,
      styles[variant],
      styles[size],
    ];

    if (disabled || loading) {
      buttonStyles.push(styles.disabled);
    }

    if (style) {
      buttonStyles.push(style);
    }

    return buttonStyles;
  };

  const getTextStyle = (): TextStyle[] => {
    const textStyles: TextStyle[] = [
      styles.text,
      styles[`${variant}Text`],
      styles[`${size}Text`],
    ];

    if (disabled) {
      textStyles.push(styles.disabledText);
    }

    if (textStyle) {
      textStyles.push(textStyle);
    }

    return textStyles;
  };

  const getLoadingColor = (): string => {
    switch (variant) {
      case 'outline':
        return '#E91E63'; // colors.primary
      case 'secondary':
        return '#FFFFFF'; // colors.white
      default:
        return '#FFFFFF'; // colors.white
    }
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getLoadingColor()} />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;