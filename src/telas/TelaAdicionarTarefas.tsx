import React, { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';

import Button from '../componentes/Button';
import Card from '../componentes/Card';
import CategoriaSelector from '../componentes/CategoriaSelector';
import Input from '../componentes/Input';
import Page from '../componentes/Page';
import ScreenTitle from '../componentes/ScreenTitle';
import { CATEGORIAS_TREINO, CategoriaTreino } from '../constants/categorias';
import { useTarefas } from '../context/TarefaContext';
import { colors } from '../theme/colors';

export default function TelaAdicionarTarefas({ navigation }: any) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState<CategoriaTreino>(CATEGORIAS_TREINO[0]);
  const { adicionarTarefa } = useTarefas();

  async function handleAdicionar() {
    if (!titulo.trim()) {
      Alert.alert('Atenção', 'Digite o título da tarefa.');
      return;
    }

    try {
      await adicionarTarefa({
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        categoria,
      });

      setTitulo('');
      setDescricao('');
      setCategoria(CATEGORIAS_TREINO[0]);
      navigation.navigate('Home');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    }
  }

  return (
    <Page scroll>
      <ScreenTitle
        title="Nova tarefa"
        subtitle="Crie uma tarefa para sua rotina de treino"
      />

      <Card>
        <Input
          label="Título"
          placeholder="Ex: Treino de perna"
          value={titulo}
          onChangeText={setTitulo}
        />

        <CategoriaSelector value={categoria} onChange={setCategoria} />

        <Input
          label="Descrição"
          placeholder="Ex: Agachamento, leg press e cadeira extensora"
          value={descricao}
          onChangeText={setDescricao}
          multiline
          textAlignVertical="top"
          style={styles.textArea}
        />

        <Button title="Adicionar tarefa" onPress={handleAdicionar} />
      </Card>
    </Page>
  );
}

const styles = StyleSheet.create({
  textArea: {
    height: 130,
    color: colors.text,
  },
});
