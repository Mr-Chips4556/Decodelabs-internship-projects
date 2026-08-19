import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../constants/colors';
import { fetchTasks, checkApiHealth } from '../api/taskApi';
import { Task } from '../types/task';

const ProfileScreen = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [darkEnabled, setDarkEnabled] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const load = async () => {
      const storedName = await AsyncStorage.getItem('user_name');
      const storedEmail = await AsyncStorage.getItem('user_email');
      if (storedName) setName(storedName);
      if (storedEmail) setEmail(storedEmail);

      try {
        const data = await fetchTasks();
        setTasks(data);
      } catch { }

      const connected = await checkApiHealth();
      setApiConnected(connected);
    };
    load();
  }, []);

  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed).length;

  const initials = name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scroll}>

        <Text style={styles.accountLabel}>ACCOUNT</Text>
        <Text style={styles.pageTitle}>Profile</Text>

        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials || '??'}</Text>
          </View>
          <View>
            <Text style={styles.userName}>{name || 'Unknown User'}</Text>
            <Text style={styles.userEmail}>{email || 'no email set'}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Tasks</Text>
          </View>
          <View style={[styles.stat, styles.statMiddle]}>
            <Text style={styles.statNum}>{pending}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{completed}</Text>
            <Text style={styles.statLabel}>Done</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>PREFERENCES</Text>
        <View style={styles.prefCard}>
          <View style={styles.prefRow}>
            <View style={styles.prefLeft}>
              <Text style={styles.prefIcon}>🔔</Text>
              <Text style={styles.prefText}>Push notifications</Text>
            </View>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{ false: COLORS.border, true: COLORS.teal }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.prefRow}>
            <View style={styles.prefLeft}>
              <Text style={styles.prefIcon}>🌙</Text>
              <Text style={styles.prefText}>Dark interface</Text>
            </View>
            <Switch
              value={darkEnabled}
              onValueChange={setDarkEnabled}
              trackColor={{ false: COLORS.border, true: COLORS.teal }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={styles.apiCard}>
          <View style={styles.prefLeft}>
            <Text style={styles.prefIcon}>🗄️</Text>
            <Text style={styles.prefText}>API connection</Text>
          </View>
          {apiConnected === null ? (
            <ActivityIndicator size="small" color={COLORS.teal} />
          ) : (
            <View style={styles.statusRow}>
              <View style={[styles.dot, { backgroundColor: apiConnected ? COLORS.teal : COLORS.danger }]} />
              <Text style={[styles.statusText, { color: apiConnected ? COLORS.teal : COLORS.danger }]}>
                {apiConnected ? 'Connected' : 'Disconnected'}
              </Text>
            </View>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, paddingBottom: 40 },
  accountLabel: {
    color: COLORS.teal,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  pageTitle: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    gap: 14,
    marginBottom: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '700',
  },
  userName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  userEmail: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 14,
  },
  statMiddle: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: COLORS.border,
  },
  statNum: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  prefCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  prefLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  prefIcon: { fontSize: 18 },
  prefText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  apiCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
});


export default ProfileScreen;
