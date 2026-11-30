import { Stack } from 'expo-router';




export default function RootLayout() {
  return (<Stack>
    <Stack.Screen
      name="index"
      options={{ title: 'Države sveta' }} />
    <Stack.Screen
      name="details" options={{ title: 'Podrobnosti države' }} />
  </Stack>

  );
}

