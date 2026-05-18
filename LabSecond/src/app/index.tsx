import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: 'https://pbs.twimg.com/profile_images/1292436458725208064/LujPh-Yy_400x400.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.name}>Gabriel Detalla</Text>

      <Text style={styles.course}>
        Bachelor of Arts in Multimedia Arts
      </Text>

      <Text style={styles.bio}>
        I am an illustrator focused on Character Design and Visual Development. I'm inspired primarily by Anime, Manga, and Video-games.
      </Text>
    </View>
  );
}

// I added a photo, changed up the colors, and realligned the elements 5/17/26

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#611515',
    alignItems: 'center', // centers horizontally
    justifyContent: 'center', // centers vertically
    padding: 20,
  },

  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },

  name: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: 'Tahoma',
    color: '#F2F2F2',
    textAlign: 'center',
  },

  course: {
    fontSize: 15,
    color: '#EB4813',
    marginBottom: 15,
    fontFamily: 'Tahoma',
    textAlign: 'center',
  },

  bio: {
    fontSize: 16,
    textAlign: 'center', // or 'justify'
    fontFamily: 'Tahoma',
    color: '#F2F2F2',
    maxWidth: 300,
  },
});
