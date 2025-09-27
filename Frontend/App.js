import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Screens
import LandingScreen from './screens/LandingScreen';
import PatientDashboard from './screens/PatientDashboard';
import AshaDashboard from './screens/AshaDashboard';
import DoctorDashboard from './screens/DoctorDashboard';
import LogVitals from './screens/LogVitals';
import Reports from './screens/Reports';
import Login from './screens/Login';
import Register from './screens/Register';
import RoleSelection from './screens/RoleSelection';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="RoleSelection"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="RoleSelection" component={RoleSelection} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="LogVitals" component={LogVitals} />
        <Stack.Screen name="Reports" component={Reports} />
        <Stack.Screen name="DoctorDashboard" component={DoctorDashboard} />
        <Stack.Screen name="AshaDashboard" component={AshaDashboard} />
        <Stack.Screen name="PatientDashboard" component={PatientDashboard} />
        <Stack.Screen name="LandingScreen" component={LandingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}