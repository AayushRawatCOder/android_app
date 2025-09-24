// src/screens/profile/SettingsScreen/SettingsScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { styles } from "./NewSettingScreen.styles";
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from "../../../types";

const NewSettingsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [notifications, setNotifications] = useState({
    app: true,
    market: false,
    starline: false,
    jackpot: false,
    digit: false,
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

  const marketList = [
    "KRANTI MORNING",
    "KALYANI MORNING",
    "NANDINI MORNING",
    "SRIDEVI",
    "TIME BAZAR",
    "MADHUR DAY",
    "NANDINI DAY",
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SETTINGS</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Notification Settings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notification Settings</Text>
          {Object.entries(notifications).map(([key, value]) => (
            <View key={key} style={styles.row}>
              <Text style={styles.rowText}>
                {key.charAt(0).toUpperCase() + key.slice(1)} Notifications
              </Text>
              <Switch
                value={value}
                onValueChange={(val) =>
                  setNotifications((prev) => ({ ...prev, [key]: val }))
                }
              />
            </View>
          ))}
        </View>

        {/* Expandable Market Settings */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("market")}
          >
            <Text style={styles.expandTitle}>Market Settings</Text>
            <Text>{expanded.market ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.market &&
            marketList.map((item) => (
              <View key={item} style={styles.row}>
                <Text style={styles.rowText}>{item}</Text>
                <Switch value={false} onValueChange={() => {}} />
              </View>
            ))}
        </View>

        {/* Starline Settings */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("starline")}
          >
            <Text style={styles.expandTitle}>Starline Settings</Text>
            <Text>{expanded.starline ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.starline && (
            <View style={styles.row}>
              <Text style={styles.rowText}>Sample Starline</Text>
              <Switch value={false} onValueChange={() => {}} />
            </View>
          )}
        </View>

        {/* Jackpot Settings */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("jackpot")}
          >
            <Text style={styles.expandTitle}>Jackpot Settings</Text>
            <Text>{expanded.jackpot ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.jackpot && (
            <View style={styles.row}>
              <Text style={styles.rowText}>Jodi Digits</Text>
              <Switch value={false} onValueChange={() => {}} />
            </View>
          )}
        </View>

        {/* Digit One Settings */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("digit")}
          >
            <Text style={styles.expandTitle}>Digit One Settings</Text>
            <Text>{expanded.digit ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.digit && (
            <View style={styles.row}>
              <Text style={styles.rowText}>Single Digit</Text>
              <Switch value={false} onValueChange={() => {}} />
            </View>
          )}
        </View>

        {/* Other Settings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Other Settings</Text>
          {Object.entries(otherSettings).map(([key, value]) => (
            <View key={key} style={styles.row}>
              <Text style={styles.rowText}>
                {key === "easyUse" ? "Easy Use" : "Biometric"}
              </Text>
              <Switch
                value={value}
                onValueChange={(val) =>
                  setOtherSettings((prev) => ({ ...prev, [key]: val }))
                }
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NewSettingsScreen;
