import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { COLORS } from '../constants/colors';
import { Task } from '../types/task';
import { fetchTasks, updateTask, deleteTask } from '../api/taskApi';
import TaskCard from '../components/TaskCard';
import ProgressCard from '../components/ProgressCard';
import SearchBar from '../components/SearchBar';
import FilterTabs, { FilterType } from '../components/FilterTabs';

const TasksScreen = ({ navigation }: any) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const loadTasks = useCallback(async () => {
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      Alert.alert(
        'Connection Error',
        'Could not reach the API.\n\nMake sure:\n• Backend is running (npm run dev)\n• Phone & PC are on same WiFi\n• IP in taskApi.ts is correct'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    setLoading(true);
    loadTasks();
  }, [loadTasks]));

  const handleToggle = async (id: string, completed: boolean) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed } : t));
    try {
      const updated = await updateTask(id, { completed });
      setTasks(prev => prev.map(t => t.id === id ? updated : t));
    } catch {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !completed } : t));
      Alert.alert('Error', 'Could not update task.');
    }
  };

  const handlePress = (task: Task) => {
    Alert.alert(
      task.title,
      `Status: ${task.completed ? '✓ Completed' : '⏳ Pending'}\nCreated: ${new Date(task.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`,
      [
        {
          text: '🗑 Delete',
          style: 'destructive',
          onPress: async () => {
            setTasks(prev => prev.filter(t => t.id !== task.id));
            try {
              await deleteTask(task.id);
            } catch {
              setTasks(prev => [...prev, task]);
              Alert.alert('Error', 'Could not delete task.');
            }
          },
        },
        { text: 'Close', style: 'cancel' },
      ]
    );
  };

  const completedTasks = tasks.filter(t => t.completed);
  const pendingTasks = tasks.filter(t => !t.completed);
  const counts = {
    all: tasks.length,
    pending: pendingTasks.length,
    completed: completedTasks.length,
  };

  const filtered = (() => {
    let base =
      filter === 'pending' ? pendingTasks :
        filter === 'completed' ? completedTasks :
          tasks;
    if (search.trim()) {
      base = base.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    return base;
  })();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <View style={styles.header}>
        <View>
          <Text style={styles.workspace}>YOUR WORKSPACE</Text>
          <Text style={styles.title}>Tasks</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>≡  {tasks.length} Tasks</Text>
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => { setRefreshing(true); loadTasks(); }}
            tintColor={COLORS.teal}
            colors={[COLORS.teal]}
          />
        }
        ListHeaderComponent={
          <>
            <ProgressCard
              total={tasks.length}
              completed={completedTasks.length}
            />
            <SearchBar value={search} onChange={setSearch} />
            <FilterTabs active={filter} counts={counts} onSelect={setFilter} />
          </>
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              color={COLORS.teal}
              size="large"
              style={{ marginTop: 50 }}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📋</Text>
              <Text style={styles.emptyText}>No tasks found</Text>
              <Text style={styles.emptySubText}>
                {search
                  ? 'Try a different search term'
                  : 'Tap + to add your first task'}
              </Text>
            </View>
          )
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={handleToggle}
            onPress={handlePress}
          />
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Add')}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
  },
  workspace: {
    color: COLORS.teal,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  badgeText: {
    color: COLORS.teal,
    fontSize: 13,
    fontWeight: '600',
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
    gap: 8,
  },
  emptyIcon: { fontSize: 42 },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 17,
    fontWeight: '600',
  },
  emptySubText: {
    color: COLORS.textMuted,
    fontSize: 13,
  },

  fab: {
    position: 'absolute',
    bottom: 86,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: COLORS.teal,
    shadowOpacity: 0.5,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
  },
  fabIcon: {
    color: '#000',
    fontSize: 30,
    fontWeight: '300',
    lineHeight: 34,
  },
});

export default TasksScreen;
