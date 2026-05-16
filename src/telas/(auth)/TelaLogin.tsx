import React, { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';

import AuthHeader from '../../componentes/AuthHeader';
import Button from '../../componentes/Button';
import Card from '../../componentes/Card';
import Input from '../../componentes/Input';
import ScreenContainer from '../../componentes/ScreenContainer';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';

export default function TelaLogin({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login, entrarSemConta } = useAuth();

  function handleLogin() {
    if (!email.trim().includes('@')) {
      Alert.alert('Email inválido', 'O email precisa conter @.');
      return;
    }

    if (!senha.trim()) {
      Alert.alert('Senha obrigatória', 'Digite uma senha para continuar.');
      return;
    }

    if (login(email, senha)) navigation.replace('Tabs');
  }

  function handleEntrarSemConta() {
    entrarSemConta();
    navigation.replace('Tabs');
  }

  return (
    <ScreenContainer>
      <AuthHeader />

      <Card>
        <Text style={styles.titulo}>Entrar</Text>
        <Text style={styles.descricao}>
          Acesse sua conta ou entre sem cadastro para organizar seus treinos.
        </Text>

        <Input
          label="Email"
          placeholder="exemplo@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Input
          label="Senha"
          placeholder="Digite sua senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <Button title="Entrar" onPress={handleLogin} />

        <Button
          title="Entrar sem uma conta"
          variant="outline"
          onPress={handleEntrarSemConta}
          style={styles.botaoSecundario}
        />

        <Text style={styles.link} onPress={() => navigation.replace('Cadastro')}>
          Criar conta
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '800',
  },
  descricao: {
    color: colors.muted,
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 22,
  },
  botaoSecundario: {
    marginTop: 12,
  },
  link: {
    color: colors.primary2,
    textAlign: 'center',
    marginTop: 18,
    fontWeight: '600',
  },
});
