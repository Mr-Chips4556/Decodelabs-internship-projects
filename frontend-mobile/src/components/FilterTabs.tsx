import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

export type FilterType = 'all' | 'pending' | 'completed';

interface FilterTabsProps {
  active: FilterType;
  counts: { all: number; pending: number; completed: number };
  onSelect: (filter: FilterType) => void;
}

const TABS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
];

const FilterTabs: React.FC<FilterTabsProps> = ({ active, counts, onSelect }) => (
  <View style={styles.container}>
    {TABS.map((tab) => (
      <TouchableOpacity
        key={tab.key}
        style={[styles.tab, active === tab.key && styles.tabActive]}
        onPress={() => onSelect(tab.key)}
        activeOpacity={0.7}
      >
        <Text style={[styles.label, active === tab.key && styles.labelActive]}>
          {tab.label}
        </Text>
        <View style={[styles.badge, active === tab.key && styles.badgeActive]}>
          <Text style={[styles.badgeText, active === tab.key && styles.badgeTextActive]}>
            {counts[tab.key]}
          </Text>
        </View>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  tabActive: {
    backgroundColor: COLORS.teal,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  labelActive: {
    color: '#000',
    fontWeight: '700',
  },
  badge: {
    backgroundColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  badgeActive: {
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  badgeText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  badgeTextActive: {
    color: '#000',
  },
});

export default FilterTabs;
