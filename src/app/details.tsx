import { useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen() {
    const { name, flag, code, capital, region, population, area } =
  useLocalSearchParams<{
    name: string;
    flag: string;
    code: string;
    capital: string;
    region: string;
    population: string;
    area: string;
  }>();

  return (
    <View style={styles.container}>
        <Image style={styles.flag}
            source={{ uri: flag }}
            resizeMode="contain"/>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.info}>Koda države: {code}</Text>
        <Text style={styles.info}>Glavno mesto: {capital}</Text>
        <Text style={styles.info}>Kontinent: {region}</Text>
        <Text style={styles.info}>Število prebivalcev: {population}</Text>
        <Text style={styles.info}>Površina: {area} km²</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    padding: 15,
  },
  flag: {
    width: '100%',
    height: 180,
    marginBottom: 15,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  info: {
    backgroundColor: 'white',
    fontSize: 16,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    fontWeight:'bold'
  },
});