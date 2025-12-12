import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'

const RootLayout = () => {
  return (
      <Stack styles={styles.topScreenButtons}>  
        <Stack.Screen
          name="index"
          options={{ title: 'Home' }}
        />
        <Stack.Screen
          name="characterCreate"
          options={{ title: 'Character Creation' }}
        />
      </Stack>

  )
}

export default RootLayout

const styles = StyleSheet.create({
    topScreenButtons:
    {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'space-between',
    }
})