// アラーム関連の型定義
export interface Alarm {
  id: string;
  groupId: string;
  time: string; // HH:MM形式
  label: string;
  isEnabled: boolean;
  repeatDays: number[]; // 0-6 (日曜日から土曜日)
  repeatType: 'none' | 'daily' | 'weekdays' | 'custom';
  createdAt: string;
  updatedAt: string;
}

// タイマー関連の型定義
export interface Timer {
  id: string;
  groupId: string;
  duration: number; // 秒単位
  label: string;
  isEnabled: boolean;
  repeatCount: number; // 0は無限繰り返し
  createdAt: string;
  updatedAt: string;
}

// グループ関連の型定義
export interface AlarmGroup {
  id: string;
  name: string;
  isEnabled: boolean;
  alarms: Alarm[];
  createdAt: string;
  updatedAt: string;
}

export interface TimerGroup {
  id: string;
  name: string;
  isEnabled: boolean;
  timers: Timer[];
  createdAt: string;
  updatedAt: string;
}

// 設定関連の型定義
export interface AppSettings {
  defaultSoundUri?: string;
  vibrationEnabled: boolean;
  snoozeMinutes: number;
  theme: 'light' | 'dark' | 'system';
}

// アクティブなアラーム/タイマーの型定義
export interface ActiveAlarm {
  alarm: Alarm;
  groupName: string;
  triggeredAt: string;
}

export interface ActiveTimer {
  timer: Timer;
  groupName: string;
  startedAt: string;
  remainingSeconds: number;
  currentRepeat: number;
}

// ナビゲーション関連の型定義
export type RootStackParamList = {
  Home: undefined;
  AlarmGroup: { groupId: string };
  AlarmEdit: { groupId: string; alarmId?: string };
  TimerGroup: { groupId: string };
  TimerEdit: { groupId: string; timerId?: string };
  AlarmActive: { activeAlarm: ActiveAlarm };
  TimerActive: { activeTimer: ActiveTimer };
  Settings: undefined;
  ImportExport: undefined;
};

export type TabParamList = {
  AlarmTab: undefined;
  TimerTab: undefined;
};

// インポート/エクスポート用の型定義
export interface ExportData {
  alarmGroups: AlarmGroup[];
  timerGroups: TimerGroup[];
  settings: AppSettings;
  exportedAt: string;
}
