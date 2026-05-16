import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import Button from '../componentes/Button';
import Card from '../componentes/Card';
import Page from '../componentes/Page';
import { useTarefas } from '../context/TarefaContext';
import { RootStackParams } from '../navegacao/AppNavegacao';
import { colors } from '../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParams, 'DetalheTarefa'>;
  route: RouteProp<RootStackParams, 'DetalheTarefa'>;
};

export default function TelaDetalheTarefa({ navigation, route }: Props) {
  const { id } = route.params;
  const { tarefas, excluirTarefa, alternarStatusTarefa } = useTarefas();
  const tarefa = tarefas.find((item) => item.id === id);

  async function handleExcluir() {
    await excluirTarefa(id);

    navigation.reset({
      index: 0,
      routes: [{ name: 'Tabs' }],
    });
  }

  async function handleStatus() {
    if (tarefa) {
      await alternarStatusTarefa(tarefa.id);
    }
  }

  if (!tarefa) {
    return (
      <Page>
        <Text style={styles.erro}>Tarefa não encontrada.</Text>
        <Button
          title="Voltar para início"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'Tabs' }],
            })
          }
        />
      </Page>
    );
  }

  return (
    <Page scroll>
      <Text style={styles.titulo}>{tarefa.titulo}</Text>
      <Text style={styles.categoria}>{tarefa.categoria}</Text>

      <Card>
        <Text style={styles.label}>Status</Text>
        <Text style={styles.texto}>{tarefa.concluida ? 'Concluída' : 'Pendente'}</Text>
      </Card>

      <Card>
        <Text style={styles.label}>Descrição</Text>
        <Text style={styles.texto}>{tarefa.descricao || 'Nenhuma descrição adicionada.'}</Text>
      </Card>

      <Button
        title={tarefa.concluida ? 'Marcar como pendente' : 'Marcar como concluída'}
        variant="outline"
        onPress={handleStatus}
      />

      <Button
        title="Excluir tarefa"
        variant="dangerOutline"
        onPress={handleExcluir}
      />
      <Button title="Voltar" variant="outline" onPress={() => navigation.goBack()} />
    </Page>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: colors.text,
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 40,
  },
  categoria: {
    color: colors.primary2,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 22,
  },
  label: {
    color: colors.primary3,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  texto: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  erro: {
    color: colors.text,
    fontSize: 20,
    textAlign: 'center',
    marginTop: 120,
    marginBottom: 20,
  },
});
