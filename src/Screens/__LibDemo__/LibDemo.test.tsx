import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Gap } from '../../components';

type Props = {
  total: number;
  completed: number;
};

export default function LibDemo({ total, completed }: Props) {
  const progress = total > 0 ? completed / total : 0;
  return (
    <View style={styles.container}>
      <Gap height={38} />
      <Text style={styles.title}>Hari Ini</Text>
      <Text style={styles.subtitle}>
        {total} Task • {completed} Selesai • {total - completed} Tersisa
      </Text>

      <View style={styles.progressBackground}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 4,
    color: '#8A8A8A',
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#EEE',
    borderRadius: 8,
    marginTop: 12,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#5F2EEA',
    borderRadius: 8,
  },
});
