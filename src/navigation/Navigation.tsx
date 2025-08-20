import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { RootStackParamList, TabParamList } from '../types';

// 画面コンポーネントのインポート（後で実装）
import HomeScreen from '../screens/HomeScreen';
import AlarmGroupScreen from '../screens/AlarmGroupScreen';
import AlarmEditScreen from '../screens/AlarmEditScreen';
import TimerGroupScreen from '../screens/TimerGroupScreen';
import TimerEditScreen from '../screens/TimerEditScreen';
import AlarmActiveScreen from '../screens/AlarmActiveScreen';
import TimerActiveScreen from '../screens/TimerActiveScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ImportExportScreen from '../screens/ImportExportScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// ホーム画面のタブナビゲーション
function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'AlarmTab') {
            iconName = focused ? 'alarm' : 'alarm-outline';
          } else if (route.name === 'TimerTab') {
            iconName = focused ? 'timer' : 'timer-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#64748b',
        headerShown: false,
      })}
    >
      <Tab.Screen
        name='AlarmTab'
        component={HomeScreen}
        options={{ tabBarLabel: 'アラーム' }}
        initialParams={{ activeTab: 'alarm' }}
      />
      <Tab.Screen
        name='TimerTab'
        component={HomeScreen}
        options={{ tabBarLabel: 'タイマー' }}
        initialParams={{ activeTab: 'timer' }}
      />
    </Tab.Navigator>
  );
}

// メインナビゲーション
export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#f8fafc',
          },
          headerTintColor: '#1e293b',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name='Home'
          component={HomeTabs}
          options={{
            title: 'TimeGroup',
            headerRight: () => (
              <Ionicons
                name='settings-outline'
                size={24}
                color='#64748b'
                style={{ marginRight: 15 }}
              />
            ),
          }}
        />
        <Stack.Screen
          name='AlarmGroup'
          component={AlarmGroupScreen}
          options={{ title: 'アラームグループ' }}
        />
        <Stack.Screen
          name='AlarmEdit'
          component={AlarmEditScreen}
          options={({ route }) => ({
            title: route.params?.alarmId ? 'アラーム編集' : 'アラーム追加',
          })}
        />
        <Stack.Screen
          name='TimerGroup'
          component={TimerGroupScreen}
          options={{ title: 'タイマーグループ' }}
        />
        <Stack.Screen
          name='TimerEdit'
          component={TimerEditScreen}
          options={({ route }) => ({
            title: route.params?.timerId ? 'タイマー編集' : 'タイマー追加',
          })}
        />
        <Stack.Screen
          name='AlarmActive'
          component={AlarmActiveScreen}
          options={{
            title: 'アラーム',
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name='TimerActive'
          component={TimerActiveScreen}
          options={{
            title: 'タイマー',
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name='Settings'
          component={SettingsScreen}
          options={{ title: '設定' }}
        />
        <Stack.Screen
          name='ImportExport'
          component={ImportExportScreen}
          options={{ title: 'インポート/エクスポート' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
