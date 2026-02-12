import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';

const Daily = () => {
  return (
    <View style={styles.MainView } >
      <TextInput style={styles.TextInput}></TextInput>
      <TouchableOpacity style={styles.button} >
        <Text>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Daily;

const styles = StyleSheet.create({
    MainView:{
flex:1, flexDirection:'row',
justifyContent:'space-around'
    },
  TextInput: {
    width: '70%',
    height: 15,
    alignSelf: 'center',
  },
  button:{
width: 20,
height:15,
backgroundColor:'blue'
  }
});
