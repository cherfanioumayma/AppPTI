import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { COLORS, USER_ROLES } from '../utils/constants';

// Écrans d'authentification
import LoginScreen from '../screens/LoginScreen';

// Écrans principaux
import SOSButtonScreen from '../screens/SOSButtonScreen';
import DashboardScreen from '../screens/DashboardScreen';

// Écrans de navigation (à créer)
import AlertHistoryScreen from '../screens/AlertHistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LiveTrackingScreen from '../screens/LiveTrackingScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navigation pour les travailleurs
const WorkerTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'SOS') {
            iconName = focused ? 'warning' : 'warning-outline';
          } else if (route.name === 'Suivi') {
            iconName = focused ? 'location' : 'location-outline';
          } else if (route.name === 'Historique') {
            iconName = focused ? 'time' : 'time-outline';
          } else if (route.name === 'Paramètres') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.lightGray,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="SOS" 
        component={SOSButtonScreen}
        options={{
          title: 'SOS',
          tabBarLabel: 'SOS',
        }}
      />
      <Tab.Screen 
        name="Suivi" 
        component={LiveTrackingScreen}
        options={{
          title: 'Suivi GPS',
          tabBarLabel: 'Suivi',
        }}
      />
      <Tab.Screen 
        name="Historique" 
        component={AlertHistoryScreen}
        options={{
          title: 'Historique',
          tabBarLabel: 'Historique',
        }}
      />
      <Tab.Screen 
        name="Paramètres" 
        component={SettingsScreen}
        options={{
          title: 'Paramètres',
          tabBarLabel: 'Paramètres',
        }}
      />
    </Tab.Navigator>
  );
};

// Navigation pour les superviseurs
const SupervisorTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Tableau de bord') {
            iconName = focused ? 'grid' : 'grid-outline';
          } else if (route.name === 'Carte') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Alertes') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Paramètres') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.lightGray,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Tableau de bord" 
        component={DashboardScreen}
        options={{
          title: 'Tableau de bord',
          tabBarLabel: 'Dashboard',
        }}
      />
      <Tab.Screen 
        name="Carte" 
        component={LiveTrackingScreen}
        options={{
          title: 'Carte en temps réel',
          tabBarLabel: 'Carte',
        }}
      />
      <Tab.Screen 
        name="Alertes" 
        component={AlertHistoryScreen}
        options={{
          title: 'Historique des alertes',
          tabBarLabel: 'Alertes',
        }}
      />
      <Tab.Screen 
        name="Paramètres" 
        component={SettingsScreen}
        options={{
          title: 'Paramètres',
          tabBarLabel: 'Paramètres',
        }}
      />
    </Tab.Navigator>
  );
};

// Navigation principale
const AppNavigator = () => {
  const { isAuthenticated, userData, loading } = useAuth();

  if (loading) {
    // Écran de chargement (à créer)
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          // Écrans d'authentification
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          // Écrans principaux selon le rôle
          <>
            {userData?.role === USER_ROLES.SUPERVISOR ? (
              <Stack.Screen name="SupervisorTabs" component={SupervisorTabNavigator} />
            ) : (
              <Stack.Screen name="WorkerTabs" component={WorkerTabNavigator} />
            )}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator; 