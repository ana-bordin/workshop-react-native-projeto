import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import PetListScreen from './src/screens/PetListScreen';
import PetDetailScreen from './src/screens/PetDetailScreen';
import PetFormScreen from './src/screens/PetFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4A90E2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'PetShop' }}
        />
        <Stack.Screen 
          name="PetList" 
          component={PetListScreen}
          options={{ title: 'Lista de Pets' }}
        />
        <Stack.Screen 
          name="PetDetail" 
          component={PetDetailScreen}
          options={{ title: 'Detalhes do Pet' }}
        />
        <Stack.Screen 
          name="PetForm" 
          component={PetFormScreen}
          options={{ title: 'Cadastrar Pet' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

