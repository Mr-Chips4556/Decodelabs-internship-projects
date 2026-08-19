import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface ProgressCardProps {
  total: number;
  completed: number;
}

const ProgressCard: React.FC<ProgressCardProps> = ({ total, completed }) => {
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Completed</Text>

      <View style={styles.row}>
        <View style={styles.countRow}>
          <Text style={styles.countDone}>{completed}</Text>
          <Text style={styles.countTotal}>/{total}</Text>
        </View>
        <Text style={styles.percent}>{percent}%</Text>
      </View>

      {/* Progress bar */}
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${percent}%` }]} />
      </View>

      <Text style={styles.sub}>
        {pending} pending · {completed} done
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  countDone: {
    color: COLORS.textPrimary,
    fontSize: 40,
    fontWeight: '700',
    lineHeight: 44,
  },
  countTotal: {
    color: COLORS.textSecondary,
    fontSize: 20,
    fontWeight: '400',
    marginBottom: 4,
  },
  percent: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '500',
  },
  barBg: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    marginBottom: 10,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    backgroundColor: COLORS.teal,
    borderRadius: 4,
  },
  sub: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});

export default ProgressCard;
