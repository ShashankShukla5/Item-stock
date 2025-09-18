import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';

const CreateScreen = ({ data, setData }) => {
  const [itemName, setItemName] = useState('');
  const [stockAmount, setStockAmount] = useState(0);
  const [isEdit, setIsEdit] = useState(false);
  const [itemId, setItemId] = useState('');

  const addItemHandler = (id = null) => {
    if (itemName != '' && stockAmount != 0) {
      const newDataItem = {
        id: Date.now(),
        name: itemName,
        stock: stockAmount,
      };
      setData([...data, newDataItem]);
    }
    setItemName('');
    setStockAmount(0);
  };

  const deleteItemHandler = id => {
    const newData = data.filter(i => i.id != id);
    setData(newData);
  };

  const editItemHandler = id => {
    setIsEdit(true);
    setItemId(id);
    const currData = data.find(i => i.id === id);
    setStockAmount(currData.stock);
    setItemName(currData.name);
  };

  const updateItemHandler = () => {
    setData(
      data.map(item =>
        item.id === itemId
          ? { ...item, name: itemName, stock: stockAmount }
          : item,
      ),
    );
    setItemName('');
    setStockAmount(0);
    setIsEdit(false);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemName}
        onChangeText={item => setItemName(item)}
      />
      <TextInput
        placeholder="Enter stock amount..."
        placeholderTextColor="#999"
        style={styles.input}
        value={stockAmount}
        onChangeText={item => setStockAmount(item)}
        keyboardType="numeric"
      />

      <Pressable
        style={styles.addButton}
        onPress={() => (isEdit ? updateItemHandler() : addItemHandler())}
      >
        <Text style={styles.buttonText}>
          {isEdit ? 'EDIT ITEM IN STOCK' : 'ADD ITEM IN STOCK'}
        </Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>Items</Text>
          <Text style={styles.headingText}>Quantity</Text>
        </View>
        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                { backgroundColor: item.stock < 20 ? '#FFCCCC' : '#DCF6BFFF' },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>
              <Text style={styles.itemText}>{item.stock}</Text>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <Pressable onPress={() => editItemHandler(item.id)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    gap: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#D7F6BFFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#CABFEEFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headingText: {
    fontWeight: 500,
    fontSize: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
  itemText: {
    fontWeight: 4400,
    fontSize: 15,
  },
});
