import { View, Text, Pressable } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native';
import { StyleSheet } from 'react-native';
import CounterScreen from './CounterScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { useEffect } from "react";

const WelcomeScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Oops!', 'Please enter your name');
      return;
    }
    try {
      await AsyncStorage.setItem('userName', name);
      navigation.replace('counter list');
    } catch (error) {
      console.log('Error storing name', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.welcomeText}>Countify</Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="white"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <Pressable style={styles.button} onPress={handleSubmit}>
          <Text style={styles.btnText}>Submit</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    width: 300,
    height: 300,
  },
  welcomeText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 50,
    margin: 20,
  },
  input: {
    borderColor: 'white',
    borderWidth: 1,
    padding: 10,
    color: 'white',
  },
  button: {
    borderWidth: 1,
    borderRadius: 5,
    margin: 20,
    alignItems: 'center',
    width: 70,
    alignSelf: 'center',
    borderColor: 'white',
  },
  btnText: {
    color: 'white',
    padding: 3,
  },
});

export default WelcomeScreen;
