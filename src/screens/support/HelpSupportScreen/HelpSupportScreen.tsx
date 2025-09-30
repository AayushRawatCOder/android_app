import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  BackHandler,
  StyleSheet,
} from 'react-native';
import { styles } from './HelpSupportScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';
import appsIcon from '../../../assets/icons/fi-rr-apps.png';
import { useFocusEffect } from '@react-navigation/native';
import AnimatedSidebar from '../../profile/SidebarMenuScreen/AnimatedSidebar';
import SidebarMenuScreen from '../../profile/SidebarMenuScreen';

const HelpSupportScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [helpType, setHelpType] = useState('');
  const [visitCount, setVisitCount] = useState(0);
  const [hasClosedModal, setHasClosedModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const modalStyles = StyleSheet.create({
    modalBackground: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalBox: {
      backgroundColor: "white",
      padding: 20,
      borderRadius: 16,
      width: "85%",
      alignItems: "center",
      shadowColor: "#000",
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 6,
      position: "relative",
    },
    closeBtn: {
      position: "absolute",
      top: 10,
      right: 10,
      zIndex: 1,
    },
    closeText: {
      fontSize: 22,
      fontWeight: "600",
      color: "#444",
    },
    title: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 20,
      textAlign: "center",
      color: "#222",
    },
    optionButton: {
      backgroundColor: "#f9f9f9",
      paddingVertical: 12,
      borderRadius: 25,
      marginVertical: 8,
      width: "90%",
      alignItems: "center",
      borderWidth: 1,
      borderColor: "#ddd",
    },
    optionText: {
      fontSize: 16,
      fontWeight: "500",
      color: "#333",
    },
  });

  const supportOptions = [
    {
      id: 'callUs',
      title: 'Call US',
      subtitle: 'Talk directly with our support team for quick assistance',
      image: require('../../../assets/icons/call-incoming.png'),
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('CallSupport', { type: helpType } as never),
    },
    {
      id: 'whatsappChat',
      title: 'WhatsApp Chat',
      subtitle: "Send us a message on WhatsApp - we'll reply shortly",
      image: require('../../../assets/icons/whatsapp.png'),
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('ChatSupport', { type: helpType } as never),
    },
    {
      id: 'liveChat',
      title: 'Live Chat',
      subtitle: 'Chat in real time with a real support agent',
      image: require('../../../assets/icons/messages-2.png'),
      backgroundColor: '#D70F2F',
      onPress: () => navigation.navigate('ChatSupport', { type: helpType } as never),
    },
  ];

  const goToHomeTab = () => {
    navigation.navigate('MainTabs', {
      screen: 'Home',
    });
    return true;
  };

  const handleBack = () => {
    goToHomeTab();
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeModalAndSelect = (option) => {
    setModalVisible(false);
    setHasClosedModal(true);
    setHelpType(option);
  };

  const closeModalAndGoHome = () => {
    setModalVisible(false);
    setHasClosedModal(true);
    goToHomeTab();
  };

  useFocusEffect(
    React.useCallback(() => {
      if (!hasClosedModal) {
        setModalVisible(true);
      }

      setVisitCount(currentCount => currentCount + 1);

      const onBackPress = () => {
        return goToHomeTab();
      };

      const backHandlerListener = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress
      );

      return () => {
        setModalVisible(false);
        backHandlerListener.remove();
      };
    }, [hasClosedModal])
  );

  const renderSupportOption = (option) => (
    <TouchableOpacity
      key={option.id}
      style={styles.optionCard}
      onPress={option.onPress}
      disabled={!helpType}
    >
      <View
        style={[
          styles.optionIcon,
          { backgroundColor: option.backgroundColor },
        ]}
      >
        <Image
          source={option.image}
          style={styles.optionImage}
          resizeMode="contain"
        />
      </View>
      <View style={styles.optionContent}>
        <Text style={styles.optionTitle}>{option.title}</Text>
        <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
      </View>
      <View style={styles.arrowContainer}>
        <Text style={styles.arrowIcon}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={closeModalAndGoHome}
      >
        <View style={modalStyles.modalBackground}>
          <View style={modalStyles.modalBox}>
            <TouchableOpacity
              style={modalStyles.closeBtn}
              onPress={closeModalAndGoHome}
            >
              <Text style={modalStyles.closeText}>×</Text>
            </TouchableOpacity>

            <Text style={modalStyles.title}>
              What Type Of Help/ Call Do You Need?
            </Text>

            <TouchableOpacity
              style={modalStyles.optionButton}
              onPress={() => closeModalAndSelect("Deposit")}
            >
              <Text style={modalStyles.optionText}>Deposit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={modalStyles.optionButton}
              onPress={() => closeModalAndSelect("Withdrawal")}
            >
              <Text style={modalStyles.optionText}>Withdrawal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={modalStyles.optionButton}
              onPress={() => closeModalAndSelect("General")}
            >
              <Text style={modalStyles.optionText}>General</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.header}>
        {/* <View style={styles.headerLeft}> */}
          <TouchableOpacity style={styles.backButton} onPress={handleMenuToggle}>
            <Image source={appsIcon} style={styles.backIcon} />
          </TouchableOpacity>
            <Text style={styles.backText}>HELP & SUPPORT</Text>
        {/* </View> */}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../../../assets/images/SupportTeamIllustration-1.png')}
            style={{ width: 220, height: 220 }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Need Help?</Text>
        </View>

        <View style={styles.optionsContainer}>
          {renderSupportOption(supportOptions[0])}
          {renderSupportOption(supportOptions[1])}
          {renderSupportOption(supportOptions[2])}
        </View>
      </ScrollView>

      {isSidebarOpen && (
        <SidebarMenuScreen
          navigation={navigation}
          onClose={handleSidebarClose}
        />
      )}
      <AnimatedSidebar
        visible={isSidebarOpen}
        onClose={handleSidebarClose}
        navigation={navigation}
        widthPct={0.84}
        backdropOpacity={0.45}
      />
    </SafeAreaView>
  );
};

export default HelpSupportScreen;