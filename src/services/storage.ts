import AsyncStorage from '@react-native-async-storage/async-storage';
import { AlarmGroup, TimerGroup, AppSettings, ExportData } from '../types';

// キー定数
const KEYS = {
  ALARM_GROUPS: 'alarm_groups',
  TIMER_GROUPS: 'timer_groups',
  SETTINGS: 'app_settings',
} as const;

// デフォルト設定
const DEFAULT_SETTINGS: AppSettings = {
  vibrationEnabled: true,
  snoozeMinutes: 5,
  theme: 'system',
};

// AsyncStorage用のヘルパー関数
const getItem = async (key: string): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    console.error(`Error getting ${key}:`, error);
    return null;
  }
};

const setItem = async (key: string, value: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.error(`Error setting ${key}:`, error);
  }
};

const removeItem = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key}:`, error);
  }
};

// アラームグループ関連
export const alarmGroupStorage = {
  getAll: async (): Promise<AlarmGroup[]> => {
    const data = await getItem(KEYS.ALARM_GROUPS);
    return data ? JSON.parse(data) : [];
  },

  save: async (groups: AlarmGroup[]): Promise<void> => {
    await setItem(KEYS.ALARM_GROUPS, JSON.stringify(groups));
  },

  add: async (group: AlarmGroup): Promise<void> => {
    const groups = await alarmGroupStorage.getAll();
    groups.push(group);
    await alarmGroupStorage.save(groups);
  },

  update: async (
    groupId: string,
    updates: Partial<AlarmGroup>
  ): Promise<void> => {
    const groups = await alarmGroupStorage.getAll();
    const index = groups.findIndex(g => g.id === groupId);
    if (index !== -1) {
      groups[index] = {
        ...groups[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      await alarmGroupStorage.save(groups);
    }
  },

  delete: async (groupId: string): Promise<void> => {
    const groups = await alarmGroupStorage.getAll();
    const filtered = groups.filter(g => g.id !== groupId);
    await alarmGroupStorage.save(filtered);
  },

  getById: async (groupId: string): Promise<AlarmGroup | null> => {
    const groups = await alarmGroupStorage.getAll();
    return groups.find(g => g.id === groupId) || null;
  },
};

// タイマーグループ関連
export const timerGroupStorage = {
  getAll: async (): Promise<TimerGroup[]> => {
    const data = await getItem(KEYS.TIMER_GROUPS);
    return data ? JSON.parse(data) : [];
  },

  save: async (groups: TimerGroup[]): Promise<void> => {
    await setItem(KEYS.TIMER_GROUPS, JSON.stringify(groups));
  },

  add: async (group: TimerGroup): Promise<void> => {
    const groups = await timerGroupStorage.getAll();
    groups.push(group);
    await timerGroupStorage.save(groups);
  },

  update: async (
    groupId: string,
    updates: Partial<TimerGroup>
  ): Promise<void> => {
    const groups = await timerGroupStorage.getAll();
    const index = groups.findIndex(g => g.id === groupId);
    if (index !== -1) {
      groups[index] = {
        ...groups[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      await timerGroupStorage.save(groups);
    }
  },

  delete: async (groupId: string): Promise<void> => {
    const groups = await timerGroupStorage.getAll();
    const filtered = groups.filter(g => g.id !== groupId);
    await timerGroupStorage.save(filtered);
  },

  getById: async (groupId: string): Promise<TimerGroup | null> => {
    const groups = await timerGroupStorage.getAll();
    return groups.find(g => g.id === groupId) || null;
  },
};

// 設定関連
export const settingsStorage = {
  get: async (): Promise<AppSettings> => {
    const data = await getItem(KEYS.SETTINGS);
    return data
      ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) }
      : DEFAULT_SETTINGS;
  },

  save: async (settings: AppSettings): Promise<void> => {
    await setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  update: async (updates: Partial<AppSettings>): Promise<void> => {
    const current = await settingsStorage.get();
    const updated = { ...current, ...updates };
    await settingsStorage.save(updated);
  },
};

// インポート/エクスポート関連
export const dataStorage = {
  exportAll: async (): Promise<ExportData> => {
    return {
      alarmGroups: await alarmGroupStorage.getAll(),
      timerGroups: await timerGroupStorage.getAll(),
      settings: await settingsStorage.get(),
      exportedAt: new Date().toISOString(),
    };
  },

  importAll: async (data: ExportData): Promise<void> => {
    if (data.alarmGroups) {
      await alarmGroupStorage.save(data.alarmGroups);
    }
    if (data.timerGroups) {
      await timerGroupStorage.save(data.timerGroups);
    }
    if (data.settings) {
      await settingsStorage.save(data.settings);
    }
  },

  clearAll: async (): Promise<void> => {
    await removeItem(KEYS.ALARM_GROUPS);
    await removeItem(KEYS.TIMER_GROUPS);
    await removeItem(KEYS.SETTINGS);
  },
};

// ユーティリティ関数
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const formatTime = (hours: number, minutes: number): string => {
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};

export const parseTime = (
  timeString: string
): { hours: number; minutes: number } => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return { hours, minutes };
};

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};
