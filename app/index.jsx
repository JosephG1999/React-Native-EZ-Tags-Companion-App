import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Link href="/characterCreate">Character Creation</Link>
      </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container: 
    {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    card:
    {
      backgroundColor: "lightgray",
      borderWidth: 1,
      padding: 10,
    }
})