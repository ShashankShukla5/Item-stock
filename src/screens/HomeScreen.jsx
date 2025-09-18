import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import AllItems from './AllItems';
import CreateScreen from './CreateScreen';

const HomeScreen = () => {
  const [data, setData] = useState([
    { id: 1, name: 'Wheat', stock: 5, unit: 'kg' },
    { id: 2, name: 'Rice', stock: 12, unit: 'kg' },
    { id: 3, name: 'Sugar', stock: 8, unit: 'kg' },
    { id: 4, name: 'Milk', stock: 20, unit: 'liters' },
    { id: 5, name: 'Eggs', stock: 30, unit: 'pieces' },
  ])

  const [view, setView] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable
          style={[
            styles.button,
            view === 0 ? { backgroundColor: '#72C37AFF' } : null,
          ]}
          onPress={() => setView(0)}
        >
          <Text
            style={[styles.btnText, view === 0 ? { color: 'white' } : null]}
          >
            All Items
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            view === 1 ? { backgroundColor: '#72C37AFF' } : null,
          ]}
          onPress={() => setView(1)}
        >
          <Text
            style={[styles.btnText, view === 1 ? { color: 'white' } : null]}
          >
            Low Stock
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            view === 2 ? { backgroundColor: '#72C37AFF' } : null,
          ]}
          onPress={() => setView(2)}
        >
          <Text
            style={[styles.btnText, view === 2 ? { color: 'white' } : null]}
          >
            Create
          </Text>
        </Pressable>
      </View>
      {view === 0 && <AllItems data={data}/>}
      {view === 1 && <AllItems data={data.filter((item)=>item.stock<20)}/>}
      {view === 2 && <CreateScreen data={data} setData={setData}/>}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    padding: '4%',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: '10',
    marginVertical: 10,
  },
  button: {
    paddingVertical: 3.5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderWidth: 0.8,
    borderColor: '#72C37AFF',
  },
  btnText: {
    color: '#72C37AFF',
    fontWeight: 400,
    fontSize: 12,
  },
});
