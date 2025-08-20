import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../utils/styles';

export default function SettingsScreen() {
  return (
    <View style={styles.centerContainer}>
      <Text style={styles.title}>設定画面</Text>
      <Text style={styles.subtitle}>実装予定</Text>
    </View>
  );
}
