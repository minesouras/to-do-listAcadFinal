import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { colors } from '../theme/colors';

type Props = TextInputProps & {
  label: string;
};

export default function Input({ label, style, ...rest }: Props) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={colors.muted2}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: '#BAE6FD',
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.card2,
    borderColor: colors.border2,
    borderWidth: 1,
    color: colors.text,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
  },
});
