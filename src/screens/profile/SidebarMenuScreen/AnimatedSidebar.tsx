// src/components/sidebar/AnimatedSidebar.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Modal, Pressable, StyleSheet, View, Platform } from 'react-native';
import SidebarMenuScreen from './SidebarMenuScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = { visible: boolean; onClose: () => void; navigation: any; widthPct?: number; backdropOpacity?: number; };

const AnimatedSidebar: React.FC<Props> = ({ visible, onClose, navigation, widthPct = 0.84, backdropOpacity = 0.45 }) => {
  const insets = useSafeAreaInsets();
  const screenW = Dimensions.get('window').width;
  const drawerW = Math.min(screenW * widthPct, 360);
  const translateX = useRef(new Animated.Value(-drawerW)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateX, { toValue: 0, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: backdropOpacity, duration: 180, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, { toValue: -drawerW, duration: 220, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 180, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      ]).start();
    }
  }, [visible, drawerW, backdropOpacity, fade, translateX]);

  return (
    <Modal visible={visible} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View style={StyleSheet.absoluteFill}>
        <Pressable style={{ flex: 1 }} onPress={onClose}>
          <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#000', opacity: fade }]} />
        </Pressable>

        <Animated.View style={[
          styles.drawer,
          { width: drawerW, paddingTop: insets.top, transform: [{ translateX }] },
        ]}>
          <SidebarMenuScreen navigation={navigation} onClose={onClose} />
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawer: {
    position: 'absolute',
    top: 0, bottom: 0, left: 0,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
      android: { elevation: 12 },
    }),
  },
});

export default AnimatedSidebar;
