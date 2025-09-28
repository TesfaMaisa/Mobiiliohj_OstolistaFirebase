import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput,Button,FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import { getDatabase, ref, push, remove } from "firebase/database";
import { app } from './ firebaseConfig';




export default function App() {
  const database = getDatabase(app);
  const [product, setProduct] = useState({
    title: '',
    amount: ''
  });
  const [items, setItems] = useState([]);



  const handleSave = () => {
    if(product.title.length == 0 || product.amount.length == 0){
      window.alert("Fields cant be empty!")
    }else{
    push(ref(database, 'items/'), product);
    }
  }
  const handeRemove = () => {
    remove(ref(database, 'items/'), product);
  }

  return (
    <View style={styles.container}>
      <View style={{marginTop:100}}>
      <TextInput
        keyboardAppearance='dark'
        returnKeyType='done'
        placeholder='Product title'
        onChangeText={text => setProduct({ ...product, title: text })}
        value={product.title} />
      <TextInput
        placeholder='Amount'
        keyboardAppearance='dark'
        returnKeyType='done'
        keyboardType='numeric'
        onChangeText={text => setProduct({ ...product, amount: text })}
        value={product.amount} />
        <View style={{flexDirection:'row'}}>
      <Button onPress={handleSave} title="Save" />
      <Button onPress={handeRemove} title="Delete" />
      </View>
      </View>
      <FlatList
        renderItem={({ item }) =>
          <View style={styles.listcontainer}>
            <Text style={{ fontSize: 18 }}>{item.title}, {item.amount}</Text>
          </View>}
        data={items} />
        <StatusBar style='auto'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#930909ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
