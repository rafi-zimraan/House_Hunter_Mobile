import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Details, Home, LibDemo, Splash } from '../Screens';

const Stack = createNativeStackNavigator();

export default function Navigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'transparent',
        statusBarTranslucent: true,
      }}
      initialRouteName="Splash"
    >
      <Stack.Screen name="LibDemo" component={LibDemo} />
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Detail" component={Details} />
    </Stack.Navigator>
  );
}
