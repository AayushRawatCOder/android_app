import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

const HelpSupportScreen2 = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  // 👇 Show popup every time screen is focused
  useFocusEffect(
    useCallback(() => {
      setModalVisible(true);
    }, [])
  );

  const handleOptionPress = (option: string) => {
    setModalVisible(false);
    navigation.navigate("HelpSupportScreen", { type: option });
  };

  return (
    <View style={styles.container}>
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>

            {/* Title */}
            <Text style={styles.title}>
              What Type Of Help/ Call Do You Need?
            </Text>

            {/* Options */}
            <TouchableOpacity
              style={styles.optionButton}
              onPress={() => handleOptionPress("Deposit")}
            >
              <Text style={styles.optionText}>Deposit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionButton}
              onPress={() => handleOptionPress("Withdrawal")}
            >
              <Text style={styles.optionText}>Withdrawal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionButton}
              onPress={() => handleOptionPress("General")}
            >
              <Text style={styles.optionText}>General</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HelpSupportScreen2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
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