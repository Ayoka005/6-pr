import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TextInput, 
  Button, 
  TouchableOpacity 
} from 'react-native';

export default function App() {

  const [flowers, setFlowers] = useState([
    { id: '1', name: 'Роза', color: 'Красный' },
    { id: '2', name: 'Тюльпан', color: 'Жёлтый' },
  ]);

  const [name, setName] = useState('');
  const [color, setColor] = useState('');

  const addFlower = () => {
    if (name === '' || color === '') return;

    const newFlower = {
      id: Date.now().toString(),
      name: name,
      color: color
    };

    setFlowers([...flowers, newFlower]);
    setName('');
    setColor('');
  };

  const deleteFlower = (id) => {
    setFlowers(flowers.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>🌸 Коллекция цветов</Text>

      <TextInput
        placeholder="Название цветка"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Цвет"
        value={color}
        onChangeText={setColor}
        style={styles.input}
      />

      <Button title="Добавить цветок" onPress={addFlower} />

      <FlatList
        data={flowers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.color}</Text>
            </View>

            <TouchableOpacity
              style={styles.delete}
              onPress={() => deleteFlower(item.id)}
            >
              <Text style={{ color: 'white' }}>Удалить</Text>
            </TouchableOpacity>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff0f6',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginTop: 10,
    backgroundColor: '#ffe4ec',
    borderRadius: 10
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  delete: {
    backgroundColor: '#ff4d6d',
    padding: 8,
    borderRadius: 6
  }

});