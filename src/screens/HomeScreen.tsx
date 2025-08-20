import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { RootStackParamList, AlarmGroup, TimerGroup } from '../types';
import {
  alarmGroupStorage,
  timerGroupStorage,
  generateId,
} from '../services/storage';
import { styles } from '../utils/styles';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;
type HomeScreenRouteProp = RouteProp<
  { params: { activeTab?: 'alarm' | 'timer' } },
  'params'
>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const route = useRoute<HomeScreenRouteProp>();

  const [alarmGroups, setAlarmGroups] = useState<AlarmGroup[]>([]);
  const [timerGroups, setTimerGroups] = useState<TimerGroup[]>([]);
  const [activeTab, setActiveTab] = useState<'alarm' | 'timer'>(
    route.params?.activeTab || 'alarm'
  );

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const alarmGroups = await alarmGroupStorage.getAll();
    const timerGroups = await timerGroupStorage.getAll();
    setAlarmGroups(alarmGroups);
    setTimerGroups(timerGroups);
  };

  const handleAddGroup = () => {
    Alert.prompt(
      'グループ追加',
      `新しい${activeTab === 'alarm' ? 'アラーム' : 'タイマー'}グループ名を入力してください`,
      [
        {
          text: 'キャンセル',
          style: 'cancel',
        },
        {
          text: '追加',
          onPress: groupName => {
            if (groupName && groupName.trim()) {
              const now = new Date().toISOString();
              if (activeTab === 'alarm') {
                const newGroup: AlarmGroup = {
                  id: generateId(),
                  name: groupName.trim(),
                  isEnabled: true,
                  alarms: [],
                  createdAt: now,
                  updatedAt: now,
                };
                alarmGroupStorage.add(newGroup);
              } else {
                const newGroup: TimerGroup = {
                  id: generateId(),
                  name: groupName.trim(),
                  isEnabled: true,
                  timers: [],
                  createdAt: now,
                  updatedAt: now,
                };
                timerGroupStorage.add(newGroup);
              }
              loadData();
            }
          },
        },
      ],
      'plain-text'
    );
  };

  const toggleGroupEnabled = async (groupId: string) => {
    if (activeTab === 'alarm') {
      const group = alarmGroups.find(g => g.id === groupId);
      if (group) {
        await alarmGroupStorage.update(groupId, {
          isEnabled: !group.isEnabled,
        });
        loadData();
      }
    } else {
      const group = timerGroups.find(g => g.id === groupId);
      if (group) {
        await timerGroupStorage.update(groupId, {
          isEnabled: !group.isEnabled,
        });
        loadData();
      }
    }
  };

  const navigateToGroup = (groupId: string) => {
    if (activeTab === 'alarm') {
      navigation.navigate('AlarmGroup', { groupId });
    } else {
      navigation.navigate('TimerGroup', { groupId });
    }
  };

  const renderGroupItem = (group: AlarmGroup | TimerGroup) => {
    const itemCount =
      'alarms' in group ? group.alarms.length : group.timers.length;
    const itemType = 'alarms' in group ? 'アラーム' : 'タイマー';

    return (
      <TouchableOpacity
        key={group.id}
        style={styles.card}
        onPress={() => navigateToGroup(group.id)}
      >
        <View style={[styles.row, styles.spaceBetween, { marginBottom: 8 }]}>
          <Text style={styles.title}>{group.name}</Text>
          <TouchableOpacity
            onPress={() => toggleGroupEnabled(group.id)}
            style={[
              styles.switch,
              group.isEnabled ? styles.switchOn : styles.switchOff,
            ]}
          >
            <View
              style={[
                styles.switchThumb,
                group.isEnabled ? styles.switchThumbOn : styles.switchThumbOff,
              ]}
            />
          </TouchableOpacity>
        </View>
        <View style={[styles.row, styles.spaceBetween]}>
          <Text style={styles.subtitle}>
            {itemCount} 件の{itemType}
          </Text>
          <Ionicons name='chevron-forward' size={16} color='#9ca3af' />
        </View>
      </TouchableOpacity>
    );
  };

  const currentGroups = activeTab === 'alarm' ? alarmGroups : timerGroups;

  return (
    <View style={styles.container}>
      {/* タブ切り替え（ボトムナビゲーションがある場合は不要だが、念のため残す） */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'alarm' ? styles.tabActive : null]}
          onPress={() => setActiveTab('alarm')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'alarm' ? styles.tabTextActive : null,
            ]}
          >
            アラーム
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'timer' ? styles.tabActive : null]}
          onPress={() => setActiveTab('timer')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'timer' ? styles.tabTextActive : null,
            ]}
          >
            タイマー
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContainer}>
        {currentGroups.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name={activeTab === 'alarm' ? 'alarm-outline' : 'timer-outline'}
              size={64}
              color='#9ca3af'
            />
            <Text style={styles.emptyText}>
              {activeTab === 'alarm' ? 'アラーム' : 'タイマー'}
              グループがありません
            </Text>
            <Text style={styles.emptySubtext}>
              「＋」ボタンを押して新しいグループを作成してください
            </Text>
          </View>
        ) : (
          currentGroups.map(renderGroupItem)
        )}
      </ScrollView>

      {/* 追加ボタン */}
      <TouchableOpacity style={styles.primaryButton} onPress={handleAddGroup}>
        <Ionicons name='add' size={28} color='white' />
      </TouchableOpacity>
    </View>
  );
}
