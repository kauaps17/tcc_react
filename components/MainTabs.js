import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ConsultasScreen from '../screens/ConsultasScreen';
import ConfigScreen from '../screens/ConfigScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs(){
  return (
    <Tab.Navigator initialRouteName="Home"
      screenOptions={{ headerShown:false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Consultas" component={ConsultasScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Config" component={ConfigScreen} />
    </Tab.Navigator>
  );
}
