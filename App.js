import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// screens imports
import PokemonScreen from './screens/PokemonScreen';
import ProductDetailsScreen from './screens/PokemonDetailsScreen';


const Tab = createBottomTabNavigator()

// const PokemonDetailsTab = () => {

//   return(
//       <ProductDetailsScreen 
//   {...props}
//   component={ProductDetailsScreen}/>
//   )

// }

export default function App() {
  return (
    
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen 
        name="Pokemon"
        component={PokemonScreen}
        />

        <Tab.Screen 
        name="Pokemon info"
        component={ProductDetailsScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>

  );
}
