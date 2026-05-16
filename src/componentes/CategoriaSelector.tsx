import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { CATEGORIAS_TREINO, CategoriaTreino } from '../constants/categorias';
import { colors } from '../theme/colors';

type Props = {
  value: CategoriaTreino;
  onChange: (categoria: CategoriaTreino) => void;
};

export default function CategoriaSelector({ value, onChange }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {CATEGORIAS_TREINO.map((categoria) => {
        const ativa = categoria === value;

        return (
          <TouchableOpacity
            key={categoria}
            style={[styles.item, ativa && styles.itemAtivo]}
            onPress={() => onChange(categoria)}
          >
            <Text style={[styles.texto, ativa && styles.textoAtivo]}>{categoria}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  item: {
    backgroundColor: colors.card2,
    borderColor: colors.border2,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
  },
  itemAtivo: {
    backgroundColor: colors.primary,
    borderColor: colors.primary2,
  },
  texto: {
    color: colors.muted,
    fontWeight: '700',
  },
  textoAtivo: {
    color: colors.text,
  },
});
