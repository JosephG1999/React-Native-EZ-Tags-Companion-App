import { StyleSheet, Text, View, TextInput, KeyboardAvoidingView } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const CharacterCreate = () => {
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <View style={styles.container}>
        {/* Character Details */}
        <TextInput style={styles.textBoxBig} placeholder="Enter Character Name"/>
        <TextInput style={styles.textBoxSmall} placeholder="Enter Character Description" multiline={true}/>
        <TextInput style={styles.textBoxMid} placeholder="Enter Max Health" keyboardType='numeric'/>
      </View>
    </KeyboardAvoidingView>
  )
}

export default CharacterCreate

const styles = StyleSheet.create({
    container: 
    {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textBoxBig:
    {
      backgroundColor: "lightgray",
      borderWidth: 1,
      padding: 10,
      fontSize: 24,
      margin: 10,
    },
    textBoxMid:
    {
      backgroundColor: "lightgray",
      borderWidth: 1,
      padding: 10,
      fontSize: 12,
      margin: 10,
    },
    textBoxSmall:
    {
      backgroundColor: "lightgray",
      borderWidth: 1,
      padding: 10,
      fontSize: 8,
      margin: 10,
    }
})