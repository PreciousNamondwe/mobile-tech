import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Explore from './(tabs)/explore';
import Home from './(tabs)';

const Stack = createNativeStackNavigator();

export function RootLayout() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="index" component={Home} />
      <Stack.Screen name="explore" component={Explore} />
    </Stack.Navigator>
  );
}

