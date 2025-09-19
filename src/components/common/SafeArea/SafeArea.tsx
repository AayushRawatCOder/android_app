// src/components/common/SafeArea/SafeArea.tsx
import React from 'react';
import { View, StatusBar } from 'react-native';
import { styles } from './SafeArea.styles';

interface SafeAreaProps {
  children: React.ReactNode;
  backgroundColor?: string;
  statusBarStyle?: 'light-content' | 'dark-content';
}

const SafeArea: React.FC<SafeAreaProps> = ({
  children,
  backgroundColor = '#E91E63',
  statusBarStyle = 'light-content'
}) => {
  return (
    <>
      <StatusBar barStyle={statusBarStyle} backgroundColor={backgroundColor} />
      <View style={[styles.container, { backgroundColor }]}>
        {children}
      </View>
    </>
  );
};

export default SafeArea;