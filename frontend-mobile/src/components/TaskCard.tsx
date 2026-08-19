import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { COLORS } from '../constants/colors';
import { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string, completed: boolean) => void;
  onPress: (task: Task) => void;
}

const formatDate = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.75}
      onPress={() => onPress(task)}
    >
      {/* Left teal accent bar */}
      <View style={[styles.accentBar, task.completed && styles.accentBarDone]} />

      {/* Checkbox circle */}
      <TouchableOpacity
        style={[styles.circle, task.completed && styles.circleDone]}
        onPress={() => onToggle(task.id, !task.completed)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {task.completed && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </TouchableOpacity>

      {/* Content */}
      <View style={styles.content}>
        <Text
          style={[styles.title, task.completed && styles.titleDone]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        <View style={styles.dateRow}>
          <Text style={styles.calIcon}>📅</Text>
          <Text style={styles.date}>{formatDate(task.createdAt)}</Text>
        </View>
      </View>

      {/* Chevron */}
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    marginBottom: 10,
    paddingVertical: 14,
    paddingRight: 14,
    overflow: 'hidden',
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: COLORS.teal,
    borderRadius: 4,
    marginRight: 12,
  },
  accentBarDone: {
    backgroundColor: COLORS.textMuted,
  },
  circle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  circleDone: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },
  checkmark: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  titleDone: {
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  calIcon: {
    fontSize: 11,
  },
  date: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  chevron: {
    color: COLORS.textSecondary,
    fontSize: 22,
    marginLeft: 6,
  },
});

export default TaskCard;
