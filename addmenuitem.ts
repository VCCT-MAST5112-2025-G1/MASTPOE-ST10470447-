import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const AddMenuItem = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { setMenuCounts } = route.params;

  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');

  const handleAddItem = () => {
    if (category.toLowerCase() === 'starters') {
      setMenuCounts((prev: any) => ({ ...prev, starters: prev.starters + 1 }));
    } else if (category.toLowerCase() === 'mains') {
      setMenuCounts((prev: any) => ({ ...prev, mains: prev.mains + 1 }));
    } else if (category.toLowerCase() === 'desserts') {
      setMenuCounts((prev: any) => ({ ...prev, desserts: prev.desserts + 1 }));
    } else if (category.toLowerCase() === 'drinks') {
      setMenuCounts((prev: any) => ({ ...prev, drinks: prev.drinks + 1 }));
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add Menu Item</Text>
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder="Category (starters, mains, desserts, drinks)"
        value={category}
        onChangeText={setCategory}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d3d3d3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  addButton: {
    backgroundColor: '#ffd700',
    padding: 10,
    borderRadius: 5,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddMenuItem;

