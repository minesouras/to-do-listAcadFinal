import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Tarefa } from '../types/tarefa';
import { colors } from '../theme/colors';

type Props = {
  tarefa: Tarefa;
  onPress: () => void;
};

export default function TaskCard({ tarefa, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.header}>
        <Text style={styles.title}>{tarefa.titulo}</Text>
        <Text style={[styles.badge, tarefa.concluida ? styles.ok : styles.pendente]}>
          {tarefa.concluida ? 'Ok' : 'Pendente'}
        </Text>
      </View>

      <Text style={styles.categoria}>{tarefa.categoria}</Text>
      <Text style={styles.descricao}>{tarefa.descricao || 'Sem descrição'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card2,
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },
  badge: {
    color: colors.text,
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  ok: {
    backgroundColor: colors.success,
  },
  pendente: {
    backgroundColor: colors.warning,
  },
  categoria: {
    color: colors.primary3,
    fontWeight: '800',
    marginTop: 12,
  },
  descricao: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 8,
    lineHeight: 22,
  },
});
