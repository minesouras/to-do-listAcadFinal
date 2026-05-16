import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  children: React.ReactNode;
  scroll?: boolean;
};

export default function Page({ children, scroll = false }: Props) {
  if (scroll) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {children}
      </ScrollView>
    );
  }

  return <View style={[styles.container, styles.content]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg2,
  },
  content: {
    padding: 24,
    paddingBottom: 50,
  },
});
