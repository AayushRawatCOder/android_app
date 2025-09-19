import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

const TestScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SANA777</Text>
      <Text style={styles.subtitle}>Welcome to your gaming app!</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E91E63',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: '#E91E63',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default TestScreen;