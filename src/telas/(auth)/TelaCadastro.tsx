import React, { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';

import AuthHeader from '../../componentes/AuthHeader';
import Button from '../../componentes/Button';
import Card from '../../componentes/Card';
import Input from '../../componentes/Input';
import ScreenContainer from '../../componentes/ScreenContainer';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';

export default function TelaCadastro({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const { criarConta } = useAuth();

  function handleCadastro() {
    if (!email.trim().includes('@')) {
      Alert.alert('Email inválido', 'O email precisa conter @.');
      return;
    }

    if (senha.trim().length < 3) {
      Alert.alert('Senha curta', 'A senha precisa ter pelo menos 3 caracteres.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    if (criarConta(email, senha)) navigation.replace('Tabs');
  }

  return (
    <ScreenContainer>
      <AuthHeader subtitle="Crie uma conta para este app" />

      <Card>
        <Text style={styles.titulo}>Criar conta</Text>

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
          placeholder="Crie uma senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <Input
          label="Confirmar senha"
          placeholder="Repita a senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          secureTextEntry
        />

        <Button title="Criar conta" onPress={handleCadastro} />

        <Text style={styles.link} onPress={() => navigation.replace('Login')}>
          Já tenho conta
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
    marginBottom: 10,
  },
  link: {
    color: colors.primary2,
    textAlign: 'center',
    marginTop: 18,
    fontWeight: '600',
  },
});
