import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../../utils';

interface Props {
  total: number;
  completed: number;
}

export default function DailyOverview({ total, completed }: Props) {
  const progress = total == 0 ? 0 : completed / total;
  const remaining = total - completed;
  const percentage = Math.round(progress * 100);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today Overview</Text>

      <View style={styles.row}>
        <Text style={styles.counter}>
          {completed}
          <Text style={styles.counterTotal}> / {total}</Text>
        </Text>

        <Text style={styles.percentage}>{percentage}%</Text>
      </View>

      <View style={styles.progressWrapper}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>

      <Text style={styles.remaining}>{remaining} task remaining</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    padding: 16,
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },

  title: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },

  counter: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.TEXT_PRIMARY,
  },

  counterTotal: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.TEXT_SECONDARY,
  },

  percentage: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.PRIMARY,
  },

  progressWrapper: {
    height: 10,
    backgroundColor: COLORS.SECONDARY,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 8,
  },

  progressFill: {
    height: '100%',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 10,
  },

  remaining: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
});
