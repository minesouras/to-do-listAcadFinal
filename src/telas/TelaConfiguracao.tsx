import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Button from '../componentes/Button';
import Card from '../componentes/Card';
import Page from '../componentes/Page';
import ScreenTitle from '../componentes/ScreenTitle';
import { useAuth } from '../context/AuthContext';
import { useTarefas } from '../context/TarefaContext';
import { colors } from '../theme/colors';

export default function TelaConfiguracao({ navigation }: any) {
  const { usuario, sair } = useAuth();
  const { usandoFirebase } = useTarefas();

  function handleSair() {
    sair();
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <Page>
      <ScreenTitle title="Configurações" subtitle="Conta, tema e armazenamento" />

      <Card>
        <Text style={styles.label}>Conta</Text>
        <Text style={styles.texto}>
          {usuario?.semConta ? 'Entrou sem uma conta' : usuario?.email ?? 'Nenhum usuário logado'}
        </Text>
        <Text style={styles.auxiliar}>Criada em: {usuario?.criadoEm ?? '-'}</Text>
      </Card>

      <Card>
        <Text style={styles.label}>Tema</Text>
        <Text style={styles.texto}>Dark azul fixo</Text>
      </Card>

      <Card>
        <Text style={styles.label}>Banco de dados</Text>
        <Text style={styles.texto}>
          {usandoFirebase ? 'Firebase Firestore ativo' : 'Firebase não configurado: usando dados temporários'}
        </Text>
      </Card>

      <Button title="Sair da conta" variant="danger" onPress={handleSair} />
    </Page>
  );
}

const styles = StyleSheet.create({
  label: {
    color: colors.primary3,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  texto: {
    color: colors.text,
    fontSize: 16,
  },
  auxiliar: {
    color: colors.muted,
    marginTop: 8,
  },
});
