import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import CariKota from './screens/CariKota';
import Cuaca from './screens/Cuaca';

// Stack = tumpukan layar. Layar baru muncul di atas, tombol back membuangnya.
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#090B18' },
          headerTintColor: '#E8F7FF',
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: '#090B18' },
        }}
      >
        <Stack.Screen
          name="CariKota"
          component={CariKota}
          options={{ title: 'NEON // WEATHER' }}
        />
        <Stack.Screen
          name="Cuaca"
          component={Cuaca}
          options={({ route }) => ({ title: `${route.params.kota.name.toUpperCase()} // LIVE` })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
