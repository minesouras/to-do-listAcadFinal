import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import TelaCadastro from '../telas/(auth)/TelaCadastro';
import TelaLogin from '../telas/(auth)/TelaLogin';
import TelaAdicionarTarefas from '../telas/TelaAdicionarTarefas';
import TelaConfiguracao from '../telas/TelaConfiguracao';
import TelaDetalheTarefa from '../telas/TelaDetalheTarefa';
import TelaHome from '../telas/TelaHome';
import { colors } from '../theme/colors';

export type RootStackParams = {
  Login: undefined;
  Cadastro: undefined;
  Tabs: undefined;
  DetalheTarefa: { id: string };
};

export type TabParams = {
  Home: undefined;
  Adicionar: undefined;
  Config: undefined;
};

const Stack = createNativeStackNavigator<RootStackParams>();
const Tab = createBottomTabNavigator<TabParams>();

function TabsRoutes() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card2,
          borderTopColor: colors.border2,
          height: 65,
        },
        tabBarActiveTintColor: colors.primary2,
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      <Tab.Screen name="Home" component={TelaHome} options={{ title: 'Início' }} />
      <Tab.Screen name="Adicionar" component={TelaAdicionarTarefas} options={{ title: 'Adicionar' }} />
      <Tab.Screen name="Config" component={TelaConfiguracao} options={{ title: 'Config' }} />
    </Tab.Navigator>
  );
}

export default function AppNavegacao() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={TelaLogin} />
        <Stack.Screen name="Cadastro" component={TelaCadastro} />
        <Stack.Screen name="Tabs" component={TabsRoutes} />
        <Stack.Screen name="DetalheTarefa" component={TelaDetalheTarefa} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
