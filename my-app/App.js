import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import PortfolioList from './components/PortfolioList';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Portfolio</Text>
      <ScrollView style={{ flex: 1 }}>
        <PortfolioList />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
});
