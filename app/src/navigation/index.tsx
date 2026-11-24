import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CentralScreen } from '../screens/CentralScreen';
import { GuiasScreen } from '../screens/GuiasScreen';
import { GuiaDetalheScreen } from '../screens/GuiaDetalheScreen';
import { FichaEmergenciaScreen } from '../screens/FichaEmergenciaScreen';
import { SincronizacaoScreen } from '../screens/SincronizacaoScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function Navegacao() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Central" component={CentralScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Guias" component={GuiasScreen} options={{ title: 'Guias por evento' }} />
        <Stack.Screen
          name="GuiaDetalhe"
          component={GuiaDetalheScreen}
          options={{ title: '' }}
        />
        <Stack.Screen
          name="FichaEmergencia"
          component={FichaEmergenciaScreen}
          options={{ title: 'Ficha de emergência' }}
        />
        <Stack.Screen
          name="Sincronizacao"
          component={SincronizacaoScreen}
          options={{ title: 'Sincronização' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
