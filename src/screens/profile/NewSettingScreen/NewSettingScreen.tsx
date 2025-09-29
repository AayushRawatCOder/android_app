import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Switch, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { styles } from "./NewSettingScreen.styles";
import { NavigationProps } from "../../../types";
import { colors } from "../../../constants";
import backarrow from '../../../assets/icons/backarrow.png'
import Downarrow from '../../../assets/icons/Chevron down.png'
import Uparrow from '../../../assets/icons/Chevron up.png'


const NewSettingScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [notifications, setNotifications] = useState({
    app: true,
    market: false,
    starline: false,
    jackpot: false,
    digit: false,
  });

  const [marketSettings, setMarketSettings] = useState({
    "KRANTI MORNING": false,
    "KALYANI MORNING": false,
    "NANDINI MORNING": false,
    SRIDEVI: false,
    "TIME BAZAR": false,
    "MADHUR DAY": false,
    "NANDINI DAY": false,
  });

  const [starlineSettings, setStarlineSettings] = useState({
    "Sample Starline": false,
  });

  const [jackpotSettings, setJackpotSettings] = useState({
    "Jodi Digits": false,
  });

  const [digitSettings, setDigitSettings] = useState({
    "Single Digit": false,
  });

  const [expanded, setExpanded] = useState({
    market: false,
    starline: false,
    jackpot: false,
    digit: false,
  });

  const [otherSettings, setOtherSettings] = useState({
    biometric: false,
    easyUse: false,
  });

  const toggleExpand = (key: keyof typeof expanded) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleMarketSetting = (market: keyof typeof marketSettings) => {
    setMarketSettings((prev) => ({ ...prev, [market]: !prev[market] }));
    setNotifications((prev) => ({ ...prev, market: true }));
  };

  const toggleStarlineSetting = (item: keyof typeof starlineSettings) => {
    setStarlineSettings((prev) => ({ ...prev, [item]: !prev[item] }));
    setNotifications((prev) => ({ ...prev, starline: true }));
  };

  const toggleJackpotSetting = (item: keyof typeof jackpotSettings) => {
    setJackpotSettings((prev) => ({ ...prev, [item]: !prev[item] }));
    setNotifications((prev) => ({ ...prev, jackpot: true }));
  };

  const toggleDigitSetting = (item: keyof typeof digitSettings) => {
    setDigitSettings((prev) => ({ ...prev, [item]: !prev[item] }));
    setNotifications((prev) => ({ ...prev, digit: true }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessible={true}
          accessibilityLabel="Go back"
          activeOpacity={0.7}
        >
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SETTINGS</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notification Settings</Text>
          {Object.entries(notifications).map(([key, value], index) => (
            <View
              key={key}
              style={[styles.row, index === Object.keys(notifications).length - 1 && styles.lastRow]}
            >
              <Text style={styles.rowText}>
                {key.charAt(0).toUpperCase() + key.slice(1)} Notifications
              </Text>
              <Switch
                value={value}
                onValueChange={(val) =>
                  setNotifications((prev) => ({ ...prev, [key]: val }))
                }
                trackColor={{ false: colors.gray, true: colors.primary }}
                thumbColor={value ? colors.white : colors.lightGray}
                accessibilityLabel={`Toggle ${key} notifications`}
              />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("market")}
            activeOpacity={0.7}
          >
            <Text style={styles.expandTitle}>Market Settings</Text>
            <Image
              source={expanded.market ? Uparrow : Downarrow}
            />
          </TouchableOpacity>
          {expanded.market &&
            Object.keys(marketSettings).map((item, index) => (
              <View
                key={item}
                style={[styles.row, index === Object.keys(marketSettings).length - 1 && styles.lastRow]}
              >
                <Text style={styles.rowText}>{item}</Text>
                <Switch
                  value={marketSettings[item as keyof typeof marketSettings]}
                  onValueChange={() => toggleMarketSetting(item as keyof typeof marketSettings)}
                  trackColor={{ false: colors.gray, true: colors.primary }}
                  thumbColor={marketSettings[item as keyof typeof marketSettings] ? colors.white : colors.lightGray}
                  accessibilityLabel={`Toggle ${item} market setting`}
                />
              </View>
            ))}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("starline")}
            activeOpacity={0.7}
          >
            <Text style={styles.expandTitle}>Starline Settings</Text>
            <Image
              source={expanded.market ? Uparrow : Downarrow}
            />
          </TouchableOpacity>
          {expanded.starline &&
            Object.keys(starlineSettings).map((item, index) => (
              <View
                key={item}
                style={[styles.row, index === Object.keys(starlineSettings).length - 1 && styles.lastRow]}
              >
                <Text style={styles.rowText}>{item}</Text>
                <Switch
                  value={starlineSettings[item as keyof typeof starlineSettings]}
                  onValueChange={() => toggleStarlineSetting(item as keyof typeof starlineSettings)}
                  trackColor={{ false: colors.gray, true: colors.primary }}
                  thumbColor={starlineSettings[item as keyof typeof starlineSettings] ? colors.white : colors.lightGray}
                  accessibilityLabel={`Toggle ${item} starline setting`}
                />
              </View>
            ))}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("jackpot")}
            activeOpacity={0.7}
          >
            <Text style={styles.expandTitle}>Jackpot Settings</Text>
            <Image
              source={expanded.market ? Uparrow : Downarrow}
            />
          </TouchableOpacity>
          {expanded.jackpot &&
            Object.keys(jackpotSettings).map((item, index) => (
              <View
                key={item}
                style={[styles.row, index === Object.keys(jackpotSettings).length - 1 && styles.lastRow]}
              >
                <Text style={styles.rowText}>{item}</Text>
                <Switch
                  value={jackpotSettings[item as keyof typeof jackpotSettings]}
                  onValueChange={() => toggleJackpotSetting(item as keyof typeof jackpotSettings)}
                  trackColor={{ false: colors.gray, true: colors.primary }}
                  thumbColor={jackpotSettings[item as keyof typeof jackpotSettings] ? colors.white : colors.lightGray}
                  accessibilityLabel={`Toggle ${item} jackpot setting`}
                />
              </View>
            ))}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("digit")}
            activeOpacity={0.7}
          >
            <Text style={styles.expandTitle}>Digit One Settings</Text>
            <Image
              source={expanded.market ? Uparrow : Downarrow}
            />
          </TouchableOpacity>
          {expanded.digit &&
            Object.keys(digitSettings).map((item, index) => (
              <View
                key={item}
                style={[styles.row, index === Object.keys(digitSettings).length - 1 && styles.lastRow]}
              >
                <Text style={styles.rowText}>{item}</Text>
                <Switch
                  value={digitSettings[item as keyof typeof digitSettings]}
                  onValueChange={() => toggleDigitSetting(item as keyof typeof digitSettings)}
                  trackColor={{ false: colors.gray, true: colors.primary }}
                  thumbColor={digitSettings[item as keyof typeof digitSettings] ? colors.white : colors.lightGray}
                  accessibilityLabel={`Toggle ${item} digit setting`}
                />
              </View>
            ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Other Settings</Text>
          {Object.entries(otherSettings).map(([key, value], index) => (
            <View
              key={key}
              style={[styles.row, index === Object.keys(otherSettings).length - 1 && styles.lastRow]}
            >
              <Text style={styles.rowText}>
                {key === "easyUse" ? "Easy Use" : "Biometric"}
              </Text>
              <Switch
                value={value}
                onValueChange={(val) =>
                  setOtherSettings((prev) => ({ ...prev, [key]: val }))
                }
                trackColor={{ false: colors.gray, true: colors.primary }}
                thumbColor={value ? colors.white : colors.lightGray}
                accessibilityLabel={`Toggle ${key === "easyUse" ? "easy use" : "biometric"} setting`}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NewSettingScreen;