import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';


type Country = {
  name: string;
  alpha3Code: string;
  capital: string;
  region: string;
  population: number;
  area: number;
  flags: {png: string;};};

export default function HomeScreen() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  async function fetchCountries() {
  setLoading(true);
    const response = await fetch('https://countries.dev/countries');
    const data = await response.json();
  setCountries(data);
  setLoading(false);
}
  useEffect(() => {
    fetchCountries();
  }, []);
if (loading) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="blue" />
      <Text>Nalaganje držav ...</Text>
    </View>
  );
}
  return (
    <View style={styles.container}>
      <Text>Seznam držav</Text>
      <Text>Število držav: {countries.length}</Text>

      {/* Seznam držav */}
      <FlatList
        data={countries}
        keyExtractor={(item) => item.alpha3Code}
        renderItem={({ item }) => (
          <Pressable style={styles.country} onPress={() => router.push({pathname: '/details',params: {name: item.name,flag: item.flags.png,code: item.alpha3Code,capital: item.capital || 'Ni podatka',region: item.region,population: String(item.population ?? 'Ni podatka'),area: String(item.area ?? 'Ni podatka'),},})}>
            <Image
              source={{ uri: item.flags.png }}
              style={styles.flag}
            />
            <Text style={styles.countryName}>{item.name}</Text>

          </Pressable>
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