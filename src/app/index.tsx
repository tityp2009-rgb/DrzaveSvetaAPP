import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

type Country = {
  name: string;
  alpha3Code: string;
  flags:
  {
    png: string;
  };
};

export default function HomeScreen() {
  const [countries, setCountries] = useState<Country[]>([]);
  async function fetchCountries() {
    const response = await fetch('https://countries.dev/countries');
    const data = await response.json();
    setCountries(data);
  }
  useEffect(() => {
    fetchCountries();
  }, []);

   return (
    <View style={styles.container}>
      <Text>Seznam držav</Text>
      <Text>Število držav: {countries.length}</Text>

      {/* Seznam držav */}
      <FlatList
        data={countries}
        keyExtractor={(item) => item.alpha3Code}
        renderItem={({ item }) => (
          <View style={styles.country}>
            <Image
      source={{ uri: item.flags.png }}
      style={styles.flag}
    />
    <Text style={styles.countryName}>{item.name}</Text>
            
          </View>
        )}
      />

    </View>
  );
  
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    padding: 10,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
  },
  flag: {
    width: 60,
    height: 40,
  },
  countryName: {
    fontSize: 18,
    marginLeft: 15,
    fontWeight: 'bold',
  },
});