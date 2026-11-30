import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function HomeScreen() {
  const [countries, setCountries] = useState([]);
  async function fetchCountries() {
    const response = await fetch('https://countries.dev/countries');
    const data = await response.json();
    setCountries(data);
  }
  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <View>
      <Text>Seznam držav</Text>
      <Text>Število držav: {countries.length}</Text>
    </View>
  );
}