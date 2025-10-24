import { useState, useEffect } from 'react';

// 本地存储 Hook
export function useLocalStorage<T>(key: string, initialValue: T) {
  // 获取初始值
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 设置值的函数
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue] as const;
}

// 游戏记录类型定义
export interface GameRecord {
  id: string;
  gameType: 'binary-guess' | 'base-conversion';
  score: number;
  level: number;
  accuracy: number;
  duration: number;
  timestamp: number;
  streak: number;
}

// 用户偏好类型定义
export interface UserPreferences {
  theme: 'matrix' | 'classic';
  soundEnabled: boolean;
  animationsEnabled: boolean;
  difficulty: 'easy' | 'normal' | 'hard';
  language: 'zh' | 'en';
}

// 游戏统计类型定义
export interface GameStats {
  totalGamesPlayed: number;
  totalScore: number;
  bestScore: number;
  averageAccuracy: number;
  totalPlayTime: number;
  favoriteGame: 'binary-guess' | 'base-conversion' | null;
  achievements: string[];
}

// 默认用户偏好
export const defaultPreferences: UserPreferences = {
  theme: 'matrix',
  soundEnabled: true,
  animationsEnabled: true,
  difficulty: 'normal',
  language: 'zh',
};

// 默认游戏统计
export const defaultStats: GameStats = {
  totalGamesPlayed: 0,
  totalScore: 0,
  bestScore: 0,
  averageAccuracy: 0,
  totalPlayTime: 0,
  favoriteGame: null,
  achievements: [],
};

// 游戏记录管理 Hook
export function useGameRecords() {
  const [records, setRecords] = useLocalStorage<GameRecord[]>('game-records', []);

  const addRecord = (record: Omit<GameRecord, 'id' | 'timestamp'>) => {
    const newRecord: GameRecord = {
      ...record,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    
    setRecords(prev => {
      const updated = [newRecord, ...prev];
      // 只保留最近100条记录
      return updated.slice(0, 100);
    });
  };

  const getRecordsByGame = (gameType: GameRecord['gameType']) => {
    return records.filter(record => record.gameType === gameType);
  };

  const getBestScore = (gameType?: GameRecord['gameType']) => {
    const filteredRecords = gameType ? getRecordsByGame(gameType) : records;
    return filteredRecords.reduce((best, record) => 
      record.score > best ? record.score : best, 0
    );
  };

  const getAverageAccuracy = (gameType?: GameRecord['gameType']) => {
    const filteredRecords = gameType ? getRecordsByGame(gameType) : records;
    if (filteredRecords.length === 0) return 0;
    
    const totalAccuracy = filteredRecords.reduce((sum, record) => sum + record.accuracy, 0);
    return Math.round(totalAccuracy / filteredRecords.length);
  };

  const clearRecords = () => {
    setRecords([]);
  };

  return {
    records,
    addRecord,
    getRecordsByGame,
    getBestScore,
    getAverageAccuracy,
    clearRecords,
  };
}

// 用户偏好管理 Hook
export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    'user-preferences', 
    defaultPreferences
  );

  const updatePreference = <K extends keyof UserPreferences>(
    key: K, 
    value: UserPreferences[K]
  ) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetPreferences = () => {
    setPreferences(defaultPreferences);
  };

  return {
    preferences,
    updatePreference,
    resetPreferences,
  };
}

// 游戏统计管理 Hook
export function useGameStats() {
  const [stats, setStats] = useLocalStorage<GameStats>('game-stats', defaultStats);
  const { records } = useGameRecords();

  // 更新统计数据
  const updateStats = () => {
    if (records.length === 0) {
      setStats(defaultStats);
      return;
    }

    const totalScore = records.reduce((sum, record) => sum + record.score, 0);
    const bestScore = records.reduce((best, record) => 
      record.score > best ? record.score : best, 0
    );
    const totalAccuracy = records.reduce((sum, record) => sum + record.accuracy, 0);
    const averageAccuracy = Math.round(totalAccuracy / records.length);
    const totalPlayTime = records.reduce((sum, record) => sum + record.duration, 0);

    // 计算最喜欢的游戏
    const gameTypeCounts = records.reduce((counts, record) => {
      counts[record.gameType] = (counts[record.gameType] || 0) + 1;
      return counts;
    }, {} as Record<string, number>);

    const favoriteGame = Object.entries(gameTypeCounts).reduce((favorite, [game, count]) => 
      favorite === null || count > (gameTypeCounts[favorite] || 0) ? game : favorite, 
      null as string | null
    ) as GameStats['favoriteGame'];

    // 计算成就
    const achievements: string[] = [];
    if (records.length >= 10) achievements.push('游戏达人');
    if (bestScore >= 1000) achievements.push('高分王者');
    if (averageAccuracy >= 90) achievements.push('精准射手');
    if (records.some(r => r.streak >= 10)) achievements.push('连击大师');
    if (totalPlayTime >= 3600000) achievements.push('时间管理大师'); // 1小时

    setStats({
      totalGamesPlayed: records.length,
      totalScore,
      bestScore,
      averageAccuracy,
      totalPlayTime,
      favoriteGame,
      achievements,
    });
  };

  // 当记录变化时更新统计
  useEffect(() => {
    updateStats();
  }, [records]);

  const resetStats = () => {
    setStats(defaultStats);
  };

  return {
    stats,
    updateStats,
    resetStats,
  };
}

// 成就系统
export const ACHIEVEMENTS = {
  '新手上路': { description: '完成第一局游戏', icon: '🎯' },
  '游戏达人': { description: '累计游戏10局', icon: '🎮' },
  '高分王者': { description: '单局得分超过1000分', icon: '👑' },
  '精准射手': { description: '平均准确率达到90%', icon: '🎯' },
  '连击大师': { description: '单局连击达到10次', icon: '⚡' },
  '时间管理大师': { description: '累计游戏时间超过1小时', icon: '⏰' },
  '二进制专家': { description: '二进制游戏达到10级', icon: '💻' },
  '进制转换王': { description: '进制转换游戏达到5级', icon: '🔢' },
} as const;