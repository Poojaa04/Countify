import { View, Text, StyleSheet, Pressable, Vibration } from 'react-native';
import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Sound from 'react-native-sound';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CounterScreen = ({ route }: any) => {
  const counter = route?.params?.counter;

  if (!counter) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: 'white' }}>No counter data found</Text>
      </SafeAreaView>
    );
  }

  const threshold = counter.threshold;
  const title = counter.title;

  const [value, setValue] = useState(counter.value ?? 0);
  const [total, setTotal] = useState(counter.total ?? 0);

  useEffect(() => {
    const loadCounterProgress = async () => {
      try {
        const stored = await AsyncStorage.getItem('counters');
        if (!stored || !counter) return;

        const list = JSON.parse(stored);

        const found = list.find((c: any) => c.id === counter.id);
        if (!found) return;

        setValue(found.value ?? 0);
        setTotal(found.total ?? 0);
      } catch (err) {
        console.log('Failed to load counter progress', err);
      }
    };

    loadCounterProgress();
  }, []);

  useEffect(() => {
    if (!counter) return;

    const saveProgress = async () => {
      try {
        const stored = await AsyncStorage.getItem('counters');
        if (!stored) return;

        const list = JSON.parse(stored);

        const updated = list.map((c: any) =>
          c.id === counter.id ? { ...c, value, total } : c,
        );

        await AsyncStorage.setItem('counters', JSON.stringify(updated));
      } catch (err) {
        console.log('Failed to save counter progress', err);
      }
    };

    saveProgress();
  }, [value, total]);

  const playSound = () => {
    const sound = new Sound('sound.wav', Sound.MAIN_BUNDLE, error => {
      if (error) {
        console.log('Failed to load sound', error);
        return;
      }
      sound.play(success => {
        if (!success) console.log('Playback failed');
        sound.release();
      });
    });
  };

  const increment = () => {
    if (value < threshold - 1) {
      setValue((prev: number) => prev + 1);
      Vibration.vibrate(200);
    } else {
      setTotal((prev: number) => prev + 1);
      Vibration.vibrate(500);
      playSound();
      setValue(0);
    }
  };

  const decrement = () => {
    if (value > 0) {
      setValue((prev: number) => prev - 1);
      Vibration.vibrate(200);
    } else return;
  };

  const reset = () => {
    setValue(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>{title}</Text>

      <Text style={styles.titleText}>Threshold: {threshold}</Text>

      <Text style={styles.value}>{value}</Text>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={increment}>
          <Text style={styles.buttonText}>Increment</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={decrement}>
          <Text style={styles.buttonText}>Decrement</Text>
        </Pressable>
      </View>

      <Pressable style={styles.resetButton} onPress={reset}>
        <Text style={styles.buttonText}>Reset</Text>
      </Pressable>

      <View style={styles.totalContainer}>
        <Text style={styles.totalBtn}> Total count: </Text>
        <Text style={styles.totalBtn}>
          {total} * {threshold} = {total * threshold}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    width: '100%',
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    position: 'absolute',
    top: 40,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
    textAlign: 'center',
  },

  titleText: {
    color: 'white',
    fontSize: 22,
    marginTop: 100,
    marginBottom: 20,
  },

  value: {
    fontSize: 64,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 40,
  },

  row: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },

  button: {
    borderWidth: 2,
    borderColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  resetButton: {
    borderWidth: 2,
    borderColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  totalContainer: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 50,
  },

  totalBtn: {
    color: 'white',
    fontSize: 20,
  },
});

export default CounterScreen;
