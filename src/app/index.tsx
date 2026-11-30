import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, RefreshControl, StyleSheet, Text, TextInput, View } from 'react-native';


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
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  async function fetchCountries(isRefreshing = false) {
  if (isRefreshing) {
  setRefreshing(true);
  await new Promise(resolve => setTimeout(resolve, 2000));
} else {
  setLoading(true);
}
  setError(false);

  try {
    const response = await fetch('https://countries.dev/countries');

    if (!response.ok) {
      throw new Error('Napaka pri nalaganju');
    }

    const data = await response.json();
    setCountries(data);

  } catch {
    setError(true);

      } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchCountries();
  }, []);
      const filteredCountries = countries.filter((country) =>
      country.name.toLowerCase().includes(search.toLowerCase())
);
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Nalaganje držav ...</Text>
      </View>
    );
  }
  if (error) {
  return (
    <View style={styles.container}>
      <Text>Napaka pri nalaganju držav.</Text>
      <Text>Preveri internetno povezavo.</Text>

      <Pressable
  style={styles.retryButton}
  onPress={() => fetchCountries()}
>
  <Text style={styles.retryText}>Poskusi znova</Text>
</Pressable>
    </View>
  );
}
  return (
    <View style={styles.container}>
      <Text>Seznam držav</Text>
      <Text>Število držav: {filteredCountries.length}</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Poišči državo ..."
        value={search}
        onChangeText={setSearch}/>
      <FlatList
        data={filteredCountries}
        ListEmptyComponent={
        <Text>Ni najdenih držav.</Text>}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => fetchCountries(true)}/>}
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
  retryButton: {
  backgroundColor: '#2563eb',
  padding: 12,
  borderRadius: 8,
  marginTop: 15,
},
retryText: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
},
searchInput: {
  backgroundColor: 'white',
  padding: 12,
  borderRadius: 8,
  fontSize: 16,
  marginTop: 10,
  marginBottom: 10,
  borderWidth: 1,
  borderColor: '#cccccc',
},
});