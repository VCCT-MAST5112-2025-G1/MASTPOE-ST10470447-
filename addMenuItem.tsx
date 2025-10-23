import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { styles } from '../styles/styles.ts';

const AddMenuItem = () => {
  const [menuCounts, setMenuCounts] = useState({
    starters: 0,
    mains: 0,
    dessert: 0,
    drinks: 0,
  });

  const [newItem, setNewItem] = useState({
    category: '',
    description: '',
    priceRange: '',
  });

  const handleAddItem = () => {
    if (newItem.category && menuCounts[newItem.category] !== undefined) {
      setMenuCounts((prevCounts) => ({
        ...prevCounts,
        [newItem.category]: prevCounts[newItem.category] + 1,
      }));
      setNewItem({ category: '', description: '', priceRange: '' }); // Reset input fields
    } else {
      Alert.alert('Error', 'Please enter a valid category (starters, mains, dessert, drinks).');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MENU</Text>
      <View style={styles.menuGrid}>
        <View style={styles.menuItem}>
          <Image
            source={require('../assets/STARTERS IMAGE.PNG')}
            style={styles.image}
          />
          <Text style={styles.itemText}>
            STARTERS ({menuCounts.starters})
          </Text>
        </View>
        <View style={styles.menuItem}>
          <Image
            source={require('../assets/main.png')}
            style={styles.image}
          />
          <Text style={styles.itemText}>
            MAINS ({menuCounts.mains})
          </Text>
        </View>
        <View style={styles.menuItem}>
          <Image
            source={require('../assets/dessert.png')}
            style={styles.image}
          />
          <Text style={styles.itemText}>
            DESSERT ({menuCounts.dessert})
          </Text>
        </View>
        <View style={styles.menuItem}>
          <Image
            source={require('../assets/drinks.png')}
            style={styles.image}
          />
          <Text style={styles.itemText}>
            DRINKS ({menuCounts.drinks})
          </Text>
        </View>
      </View>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="description"
          value={newItem.description}
          onChangeText={(text) =>
            setNewItem((prev) => ({ ...prev, description: text }))
          }
        />
        <TextInput
          style={styles.input}
          placeholder="price range"
          value={newItem.priceRange}
          onChangeText={(text) =>
            setNewItem((prev) => ({ ...prev, priceRange: text }))
          }
        />
        <TextInput
          style={styles.input}
          placeholder="category (e.g., starters, mains, dessert, drinks)"
          value={newItem.category}
          onChangeText={(text) =>
            setNewItem((prev) => ({ ...prev, category: text.toLowerCase() }))
          }
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
          <Text style={styles.addButtonText}>add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddMenuItem;