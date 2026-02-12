import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Linking } from 'react-native';

export default function PortfolioItem({ title, description, image, link }) {
  return (
    <View style={styles.card}>
      {image ? <Image source={image} style={styles.image} /> : null}

      <Text style={styles.title}>{title || 'No Title'}</Text>
      <Text>{description || 'No Description'}</Text>

      {link ? (
        <TouchableOpacity onPress={() => Linking.openURL(link)}>
          <Text style={styles.link}>View Project</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 12,
    elevation: 3,
  },
  image: {
    width: 250,
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  link: { color: '#1e90ff', fontWeight: 'bold', marginTop: 5 },
});
