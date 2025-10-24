import React from 'react';
import { Trophy, Target, Clock, Gamepad2, Award, RotateCcw } from 'lucide-react';
import { useGameStats, useGameRecords, ACHIEVEMENTS } from '../hooks/useLocalStorage';

const GameStats: React.FC = () => {
  const { stats, resetStats } = useGameStats();
  const { records, clearRecords } = useGameRecords();

  const formatTime = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}小时${minutes % 60}分钟`;
    } else if (minutes > 0) {
      return `${minutes}分钟${seconds % 60}秒`;
    } else {
      return `${seconds}秒`;
    }
  };

  const handleResetAll = () => {
    if (window.confirm('确定要清除所有游戏数据吗？此操作不可恢复！')) {
      resetStats();
      clearRecords();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-matrix-green font-mono mb-2">
          游戏统计
        </h2>
        <p className="text-gray-300">
          查看你的游戏成就和历史记录
        </p>
      </div>

      {/* 总体统计 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="digital-display text-center p-6">
          <Gamepad2 className="mx-auto mb-3 text-matrix-blue" size={32} />
          <div className="text-2xl font-bold text-matrix-green mb-1">
            {stats.totalGamesPlayed}
          </div>
          <div className="text-sm text-gray-400">总游戏局数</div>
        </div>

        <div className="digital-display text-center p-6">
          <Trophy className="mx-auto mb-3 text-matrix-orange" size={32} />
          <div className="text-2xl font-bold text-matrix-green mb-1">
            {stats.bestScore}
          </div>
          <div className="text-sm text-gray-400">最高得分</div>
        </div>

        <div className="digital-display text-center p-6">
          <Target className="mx-auto mb-3 text-matrix-purple" size={32} />
          <div className="text-2xl font-bold text-matrix-green mb-1">
            {stats.averageAccuracy}%
          </div>
          <div className="text-sm text-gray-400">平均准确率</div>
        </div>

        <div className="digital-display text-center p-6">
          <Clock className="mx-auto mb-3 text-matrix-blue" size={32} />
          <div className="text-2xl font-bold text-matrix-green mb-1">
            {formatTime(stats.totalPlayTime)}
          </div>
          <div className="text-sm text-gray-400">总游戏时间</div>
        </div>
      </div>

      {/* 成就系统 */}
      <div className="card-matrix bg-matrix-gray p-6 rounded-lg mb-8">
        <h3 className="text-xl font-bold text-matrix-green mb-4 flex items-center">
          <Award className="mr-2" size={24} />
          成就徽章
        </h3>
        
        {stats.achievements.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <div className="text-4xl mb-4">🎯</div>
            <p>还没有获得任何成就，快去游戏中解锁吧！</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.achievements.map((achievement) => {
              const achievementData = ACHIEVEMENTS[achievement as keyof typeof ACHIEVEMENTS];
              return (
                <div key={achievement} className="bg-matrix-dark-gray p-4 rounded-lg border border-matrix-green/30">
                  <div className="text-center">
                    <div className="text-3xl mb-2">{achievementData?.icon}</div>
                    <div className="font-bold text-matrix-green mb-1">{achievement}</div>
                    <div className="text-xs text-gray-400">{achievementData?.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 最近游戏记录 */}
      <div className="card-matrix bg-matrix-gray p-6 rounded-lg mb-8">
        <h3 className="text-xl font-bold text-matrix-green mb-4">
          最近游戏记录
        </h3>
        
        {records.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <div className="text-4xl mb-4">📊</div>
            <p>还没有游戏记录，开始你的第一局游戏吧！</p>
          </div>
        ) : (
          <div className="space-y-3">
            {records.slice(0, 10).map((record) => (
              <div key={record.id} className="bg-matrix-dark-gray p-4 rounded-lg flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">
                    {record.gameType === 'binary-guess' ? '🔢' : '🔄'}
                  </div>
                  <div>
                    <div className="font-bold text-matrix-blue">
                      {record.gameType === 'binary-guess' ? '二进制猜数字' : '进制转换挑战'}
                    </div>
                    <div className="text-sm text-gray-400">
                      {new Date(record.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                
                <div className="text-right space-y-1">
                  <div className="text-matrix-green font-bold">
                    {record.score}分 (L{record.level})
                  </div>
                  <div className="text-xs text-gray-400">
                    准确率: {record.accuracy}% | 连击: x{record.streak}
                  </div>
                </div>
              </div>
            ))}
            
            {records.length > 10 && (
              <div className="text-center text-gray-400 text-sm">
                还有 {records.length - 10} 条记录...
              </div>
            )}
          </div>
        )}
      </div>

      {/* 游戏偏好 */}
      {stats.favoriteGame && (
        <div className="card-matrix bg-matrix-gray p-6 rounded-lg mb-8">
          <h3 className="text-xl font-bold text-matrix-green mb-4">
            游戏偏好
          </h3>
          <div className="text-center">
            <div className="text-4xl mb-4">
              {stats.favoriteGame === 'binary-guess' ? '🔢' : '🔄'}
            </div>
            <div className="text-lg font-bold text-matrix-blue mb-2">
              最喜欢的游戏: {stats.favoriteGame === 'binary-guess' ? '二进制猜数字' : '进制转换挑战'}
            </div>
            <div className="text-sm text-gray-400">
              基于游戏次数统计
            </div>
          </div>
        </div>
      )}

      {/* 重置按钮 */}
      {(stats.totalGamesPlayed > 0 || records.length > 0) && (
        <div className="text-center">
          <button
            onClick={handleResetAll}
            className="btn-matrix bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-500 transition-colors"
          >
            <RotateCcw className="inline mr-2" size={16} />
            清除所有数据
          </button>
          <p className="text-xs text-gray-400 mt-2">
            此操作将清除所有游戏记录和统计数据
          </p>
        </div>
      )}
    </div>
  );
};

export default GameStats;