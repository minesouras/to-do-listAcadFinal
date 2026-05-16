import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';

import Page from '../componentes/Page';
import ScreenTitle from '../componentes/ScreenTitle';
import TaskCard from '../componentes/TaskCard';
import { useTarefas } from '../context/TarefaContext';
import { colors } from '../theme/colors';

export default function TelaHome({ navigation }: any) {
  const { tarefas, carregando } = useTarefas();

  return (
    <Page>
      <ScreenTitle
        title="Minhas tarefas"
        subtitle="Organize seus treinos da semana"
      />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            {carregando ? 'Carregando tarefas...' : 'Nenhuma tarefa cadastrada.'}
          </Text>
        }
        renderItem={({ item }) => (
          <TaskCard
            tarefa={item}
            onPress={() => navigation.navigate('DetalheTarefa', { id: item.id })}
          />
        )}
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  lista: {
    paddingBottom: 110,
  },
  vazio: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 60,
    fontSize: 16,
  },
});
