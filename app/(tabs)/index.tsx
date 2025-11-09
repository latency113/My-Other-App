import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const index = () => {
  return (
    <View style={[styles.constainer, styles.bgColor]}>
      <Text>index</Text>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  constainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bgColor: {
    backgroundColor: '#fff',
  }
}) 