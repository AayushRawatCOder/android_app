import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
} from "react-native";
import { styles } from "./NewSettingScreen.styles";
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from "../../../types";
import backarrow from '../../../assets/icons/backarrow.png'

const NewSettingScreen: React.FC<NavigationProps> = ({ navigation }) => {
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
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SETTINGS</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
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
                trackColor={{ false: "#767577", true: "#D32F2F" }}
                thumbColor={value ? "#fff" : "#f4f3f4"}
              />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("market")}
          >
            <Text style={styles.expandTitle}>Market Settings</Text>
            <Text style={styles.expandIcon}>{expanded.market ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.market &&
            marketList.map((item) => (
              <View key={item} style={styles.row}>
                <Text style={styles.rowText}>{item}</Text>
                <Switch
                  value={false}
                  onValueChange={() => {}}
                  trackColor={{ false: "#767577", true: "#D32F2F" }}
                  thumbColor="#f4f3f4"
                />
              </View>
            ))}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("starline")}
          >
            <Text style={styles.expandTitle}>Starline Settings</Text>
            <Text style={styles.expandIcon}>{expanded.starline ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.starline && (
            <View style={styles.row}>
              <Text style={styles.rowText}>Sample Starline</Text>
              <Switch
                value={false}
                onValueChange={() => {}}
                trackColor={{ false: "#767577", true: "#D32F2F" }}
                thumbColor="#f4f3f4"
              />
            </View>
          )}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("jackpot")}
          >
            <Text style={styles.expandTitle}>Jackpot Settings</Text>
            <Text style={styles.expandIcon}>{expanded.jackpot ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.jackpot && (
            <View style={styles.row}>
              <Text style={styles.rowText}>Jodi Digits</Text>
              <Switch
                value={false}
                onValueChange={() => {}}
                trackColor={{ false: "#767577", true: "#D32F2F" }}
                thumbColor="#f4f3f4"
              />
            </View>
          )}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.expandHeader}
            onPress={() => toggleExpand("digit")}
          >
            <Text style={styles.expandTitle}>Digit One Settings</Text>
            <Text style={styles.expandIcon}>{expanded.digit ? "˅" : ">"}</Text>
          </TouchableOpacity>
          {expanded.digit && (
            <View style={styles.row}>
              <Text style={styles.rowText}>Single Digit</Text>
              <Switch
                value={false}
                onValueChange={() => {}}
                trackColor={{ false: "#767577", true: "#D32F2F" }}
                thumbColor="#f4f3f4"
              />
            </View>
          )}
        </View>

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
                trackColor={{ false: "#767577", true: "#D32F2F" }}
                thumbColor={value ? "#fff" : "#f4f3f4"}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NewSettingScreen;