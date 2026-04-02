

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./src/screens/Home";
import Navi from "./src/screens/Nivigation";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Nivigation" component={Navi} />
      
      </Stack.Navigator>

    </NavigationContainer>
  );
};
export default App
