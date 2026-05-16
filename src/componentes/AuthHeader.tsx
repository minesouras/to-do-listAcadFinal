import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  title?: string;
  subtitle?: string;
};

export default function AuthHeader({
  title = 'FIT',
  subtitle = 'Seu treino organizado como uma to-do list.',
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        {title}
        <Text style={styles.logoAzul}>TASK</Text>
      </Text>
      <Text style={styles.subtitulo}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 34,
  },
  logo: {
    color: colors.text,
    fontSize: 44,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
  logoAzul: {
    color: colors.primary2,
  },
  subtitulo: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
  },
});
