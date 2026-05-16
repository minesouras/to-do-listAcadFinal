import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { colors } from '../theme/colors';

type Props = TouchableOpacityProps & {
  title: string;
  variant?: 'primary' | 'danger' | 'outline' | 'dangerOutline';
};

export default function Button({ title, variant = 'primary', style, ...rest }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], style]}
      activeOpacity={0.85}
      {...rest}
    >
      <Text
        style={[
          styles.buttonText,
          variant === 'outline' && styles.outlineText,
          variant === 'dangerOutline' && styles.dangerOutlineText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 18,
    padding: 17,
    alignItems: 'center',
    marginTop: 8,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary2,
  },
  dangerOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  buttonText: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 17,
  },
  outlineText: {
    color: colors.primary2,
  },
  dangerOutlineText: {
    color: colors.danger,
  },
});
