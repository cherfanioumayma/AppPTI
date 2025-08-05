import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, color: 'blue' }}>🚨 Application PTI</Text>
      <Text style={{ fontSize: 16, color: 'green', marginTop: 10 }}>✅ Fonctionne !</Text>
    </View>
  );
} 