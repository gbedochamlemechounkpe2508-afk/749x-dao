import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DarkTheme, Theme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CatalogueScreen } from '../screens/CatalogueScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { colors } from '../theme/colors';

/**
 * Navigation par onglets en bas d'écran — Catalogue, Rechercher, Soumettre
 * (bouton central), Classement, Profil — conformément à la décision
 * "Forme du produit" de docs/PLAN.md. Seul l'onglet Catalogue est
 * fonctionnel en Phase 1 ; les autres affichent un écran "à venir".
 */

const Tab = createBottomTabNavigator();

const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.backgroundDeep,
    text: colors.text,
    border: colors.border,
    primary: colors.blue,
  },
};

function TabIcon({ symbol, focused }: { symbol: string; focused: boolean }) {
  return (
    <Text style={{ fontSize: 18, color: focused ? colors.blue : colors.textDim }}>{symbol}</Text>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.blue,
          tabBarInactiveTintColor: colors.textDim,
          tabBarStyle: {
            backgroundColor: colors.backgroundDeep,
            borderTopColor: colors.border,
          },
        }}
      >
        <Tab.Screen
          name="Catalogue"
          component={CatalogueScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon symbol="▦" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Rechercher"
          options={{ tabBarIcon: ({ focused }) => <TabIcon symbol="⌕" focused={focused} /> }}
        >
          {() => <PlaceholderScreen label="Rechercher" />}
        </Tab.Screen>
        <Tab.Screen
          name="Soumettre"
          options={{
            tabBarIcon: ({ focused }) => <TabIcon symbol="＋" focused={focused} />,
          }}
        >
          {() => <PlaceholderScreen label="Soumettre" />}
        </Tab.Screen>
        <Tab.Screen
          name="Classement"
          options={{ tabBarIcon: ({ focused }) => <TabIcon symbol="🏆" focused={focused} /> }}
        >
          {() => <PlaceholderScreen label="Classement" />}
        </Tab.Screen>
        <Tab.Screen
          name="Profil"
          options={{ tabBarIcon: ({ focused }) => <TabIcon symbol="☺" focused={focused} /> }}
        >
          {() => <PlaceholderScreen label="Profil" />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
