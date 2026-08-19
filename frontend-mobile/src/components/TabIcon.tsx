import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type TabName = 'tasks' | 'add' | 'profile';

interface TabIconProps {
  name: TabName;
  color: string;
  focused: boolean;
}

// SVG-like icons using Unicode that render reliably on Android & iOS
const ICONS: Record<TabName, string> = {
  tasks:   '⊞',
  add:     '⊕',
  profile: '⊙',
};

const TabIcon: React.FC<TabIconProps> = ({ name, color, focused }) => (
  <View style={[styles.container, focused && styles.focused]}>
    <Text style={[styles.icon, { color }]}>
      {ICONS[name]}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: 36,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  focused: {
    backgroundColor: 'rgba(0, 212, 170, 0.12)',
  },
  icon: {
    fontSize: 22,
    lineHeight: 26,
  },
});

export default TabIcon;
