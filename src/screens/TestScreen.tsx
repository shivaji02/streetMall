import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TestScreen: React.FC = () => {
  console.log('🧪 TestScreen rendering...');
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TEST SCREEN IS WORKING!</Text>
      <Text style={styles.text}>If you see this, navigation is working</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  text: {
    fontSize: 18,
    color: '#000000',
    textAlign: 'center',
    marginVertical: 10,
  },
});

export default TestScreen;
