import { useEffect, useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';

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
    <View style={{ flex: 1 }}>
      <Text>Seznam držav</Text>
      <Text>Število držav: {countries.length}</Text>

      {/* Seznam držav */}
      <FlatList
        data={countries}
        keyExtractor={(item) => item.alpha3Code}
        renderItem={({ item }) => (
          <View>
            <Image
      source={{ uri: item.flags.png }}
      style={{ width: 60, height: 40 }}
    />
    <Text>{item.name}</Text>
            
          </View>
        )}
      />

    </View>
  );
  
}