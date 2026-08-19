import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { createTask } from '../api/taskApi';

const MAX_CHARS = 120;
const QUICK_PICKS = ['Follow up with client', 'Review pull request', 'Plan weekly sprint'];

const AddTaskScreen = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    const trimmed = title.trim();
    if (!trimmed) {
      Alert.alert('Required', 'Please enter a task title.');
      return;
    }
    setLoading(true);
    try {
      await createTask(trimmed);
      setTitle('');
      navigation.navigate('Tasks');
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Could not create task. Check your API connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    navigation.navigate('Tasks');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.createLabel}>CREATE</Text>
              <Text style={styles.pageTitle}>Add task</Text>
            </View>
            <TouchableOpacity style={styles.backBtn} onPress={handleCancel}>
              <View style={styles.backIconContainer}>
                <Text style={styles.backIcon}>←</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.fieldLabel}>Task title</Text>
            <TextInput
              style={styles.input}
              placeholder="What needs to get done?"
              placeholderTextColor={COLORS.textMuted}
              value={title}
              onChangeText={text => text.length <= MAX_CHARS && setTitle(text)}
              multiline
              maxLength={MAX_CHARS}
              autoFocus
            />
            <Text style={styles.charCount}>{title.length}/{MAX_CHARS} characters</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.quickHeader}>
              <Text style={styles.quickIcon}>✦</Text>
              <Text style={styles.quickTitle}>Quick picks</Text>
            </View>
            <View style={styles.chips}>
              {QUICK_PICKS.map(pick => (
                <TouchableOpacity
                  key={pick}
                  style={[styles.chip, title === pick && styles.chipSelected]}
                  onPress={() => setTitle(pick)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.chipText, title === pick && styles.chipTextSelected]}>
                    {pick}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={handleCancel}
              activeOpacity={0.75}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.addBtn, (!title.trim() || loading) && styles.addBtnDisabled]}
              onPress={handleAdd}
              disabled={!title.trim() || loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={styles.addText}>Add task</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, paddingBottom: 60 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 28,
  },
  createLabel: {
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
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  backIconContainer: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: COLORS.textPrimary,
    fontSize: 22,
    lineHeight: 22,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
    marginTop: -2,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  fieldLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    color: COLORS.textPrimary,
    fontSize: 15,
    borderWidth: 1.5,
    borderColor: COLORS.teal,
    borderRadius: 10,
    padding: 14,
    minHeight: 56,
    textAlignVertical: 'top',
  },
  charCount: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 6,
  },
  quickHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 6,
  },
  quickIcon: {
    color: COLORS.teal,
    fontSize: 14,
  },
  quickTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: COLORS.cardAlt,
  },
  chipSelected: {
    borderColor: COLORS.teal,
    backgroundColor: COLORS.tealMuted,
  },
  chipText: {
    color: COLORS.textPrimary,
    fontSize: 13,
  },
  chipTextSelected: {
    color: COLORS.teal,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  addBtn: {
    flex: 1,
    backgroundColor: COLORS.teal,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  addBtnDisabled: {
    opacity: 0.45,
  },
  addText: {
    color: '#000',
    fontSize: 15,
    fontWeight: '700',
  },
});

export default AddTaskScreen;
