import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  TextInput,
  FlatList,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

const CounterList = ({ navigation }: any) => {
  const [userName, setUserName] = useState('');
  const [counters, setCounters] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [threshold, setThreshold] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingCounterId, setEditingCounterId] = useState<string | null>(null);

  useEffect(() => {
    const loadName = async () => {
      const storedName = await AsyncStorage.getItem('userName');
      if (storedName) setUserName(storedName);
    };
    loadName(); // search about this
  }, []);

  useEffect(() => {
    const loadCounters = async () => {
    const stored = await AsyncStorage.getItem('counters');
    if (stored) setCounters(JSON.parse(stored));
  };
    loadCounters();
  }, []);

  

  const saveCounter = async () => {
    if (!title || !threshold) return;

    if (!/^\d+$/.test(threshold)) {
      Alert.alert('Invalid Input', 'Please enter only numbers for threshold');
      return;
    }

    const numericThreshold = Number(threshold);

    let updatedList = [];

    if (isEditMode && editingCounterId) {
      updatedList = counters.map(c =>
        c.id === editingCounterId
          ? { ...c, title, threshold: Number(threshold) }
          : c,
      );
    } else {
      const newCounter = {
        id: Date.now().toString(),
        title,
        threshold: Number(threshold),
        value: 0,
        total: 0,
      };

      updatedList = [...counters, newCounter];
    }

    setCounters(updatedList);
    await AsyncStorage.setItem('counters', JSON.stringify(updatedList));

    setShowModal(false);
    setTitle('');
    setThreshold('');
    setEditingCounterId(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.header}>Hello {userName} </Text>

        <Pressable
          style={styles.topAddBtn}
          onPress={() => {
            setIsEditMode(false);
            setTitle('');
            setThreshold('');
            setShowModal(true);
          }}
        >
          <Text style={styles.addText}>Add Counter</Text>
        </Pressable>
      </View>

      {counters.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No counters yet</Text>
        </View>
      ) : (
        <FlatList
          data={counters}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={true}
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item: counter }) => (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate('counter Screen', { counter })}
              >
              <Text style={styles.cardTitle}>{counter.title}</Text>

              <Text style={styles.thresholdText}>
                Threshold: {counter.threshold}
              </Text>

              <View style={styles.cardButtons}>
                <Pressable
                  style={styles.editBtn}
                  onPress={() => {
                    setIsEditMode(true);
                    setEditingCounterId(counter.id);
                    setTitle(counter.title);
                    setThreshold(String(counter.threshold));
                    setShowModal(true);
                  }}
                >
                  <Text style={styles.btnText}>Edit</Text>
                </Pressable>

                <Pressable
                  style={styles.deleteBtn}
                  onPress={async () => {
                    const updated = counters.filter(c => c.id !== counter.id);
                    setCounters(updated);
                    await AsyncStorage.setItem(
                      'counters',
                      JSON.stringify(updated),
                    );
                  }}
                >
                  <Text style={styles.btnText}>Delete</Text>
                </Pressable>
              </View>
            </Pressable>
          )}
        />
      )}

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {isEditMode ? 'Edit Counter' : 'Create Counter'}
            </Text>

            <TextInput
              placeholder="Counter Title"
              placeholderTextColor="gray"
              style={styles.input}
              value={title}
              onChangeText={setTitle}
            />

            <TextInput
              placeholder="Threshold"
              placeholderTextColor="gray"
              style={styles.input}
              keyboardType="number-pad"
              value={threshold}
              onChangeText={setThreshold}
            />

            <Pressable style={styles.createBtn} onPress={saveCounter}>
              <Text style={styles.btnText}>
                {isEditMode ? 'Save Changes' : 'Create Counter'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelBtn}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  topBar: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  header: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },

  topAddBtn: {
    backgroundColor: '#E1AD01',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  addText: {
    color: 'black',
    fontWeight: '700',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    color: 'gray',
    fontSize: 18,
  },

  card: {
    borderWidth: 1,
    borderColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 15,
  },

  cardTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
  },

  thresholdText: {
    color: 'gray',
    marginTop: 4,
  },

  cardButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },

  editBtn: {
    borderWidth: 1,
    borderColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  deleteBtn: {
    borderWidth: 1,
    borderColor: 'red',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },

  modalBox: {
    width: 300,
    backgroundColor: '#111',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'white',
  },

  modalTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: 'white',
    color: 'white',
    padding: 10,
    marginTop: 10,
    borderRadius: 6,
  },

  createBtn: {
    borderWidth: 1,
    borderColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },

  cancelBtn: {
    borderWidth: 1,
    borderColor: 'red',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default CounterList;
