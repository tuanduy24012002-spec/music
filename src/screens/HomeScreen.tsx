import React from 'react';
import { View } from 'react-native';
import Hello from '../components/Hello';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Hello>Welcome</Hello>
    </View>
  );
}
