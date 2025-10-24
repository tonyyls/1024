import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Zap, Target, Clock } from 'lucide-react';
import { useGameRecords } from '../hooks/useLocalStorage';

interface Challenge {
  question: string;
  fromBase: string;
  toBase: string;
  answer: string;
  difficulty: number;
}

interface GameState {
  score: number;
  level: number;
  currentChallenge: Challenge | null;
  timeRemaining: number;
  isPlaying: boolean;
  gameOver: boolean;
  streak: number;
  totalQuestions: number;
  correctAnswers: number;
  startTime: number;
}

const BaseConversionChallenge: React.FC = () => {
  const { addRecord, getBestScore, getAverageAccuracy } = useGameRecords();
  
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    level: 1,
    currentChallenge: null,
    timeRemaining: 45,
    isPlaying: false,
    gameOver: false,
    streak: 0,
    totalQuestions: 0,
    correctAnswers: 0,
    startTime: 0,
  });
  
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | '' }>({
    message: '',
    type: '',
  });

  const bases = [
    { name: '二进制', value: 2, prefix: '0b' },
    { name: '八进制', value: 8, prefix: '0o' },
    { name: '十进制', value: 10, prefix: '' },
    { name: '十六进制', value: 16, prefix: '0x' },
  ];

  // 生成随机挑战
  const generateChallenge = (level: number): Challenge => {
    const availableBases = level === 1 ? [2, 10] : level === 2 ? [2, 8, 10] : [2, 8, 10, 16];
    
    let fromBase, toBase;
    do {
      fromBase = availableBases[Math.floor(Math.random() * availableBases.length)];
      toBase = availableBases[Math.floor(Math.random() * availableBases.length)];
    } while (fromBase === toBase);

    // 根据等级调整数值范围
    const maxValue = level === 1 ? 31 : level === 2 ? 127 : level === 3 ? 255 : 1023;
    const minValue = level === 1 ? 1 : level === 2 ? 8 : 16;
    
    const decimal = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    const question = decimal.toString(fromBase).toUpperCase();
    const answer = decimal.toString(toBase).toUpperCase();
    
    const fromBaseName = bases.find(b => b.value === fromBase)?.name || '';
    const toBaseName = bases.find(b => b.value === toBase)?.name || '';
    
    return {
      question,
      fromBase: fromBaseName,
      toBase: toBaseName,
      answer,
      difficulty: level,
    };
  };

  // 开始游戏
  const startGame = () => {
    const newChallenge = generateChallenge(1);
    setGameState({
      score: 0,
      level: 1,
      currentChallenge: newChallenge,
      timeRemaining: 45,
      isPlaying: true,
      gameOver: false,
      streak: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      startTime: Date.now(),
    });
    setUserAnswer('');
    setFeedback({ message: '', type: '' });
  };

  // 重置游戏
  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      gameOver: false,
      timeRemaining: 45,
      currentChallenge: null,
    }));
    setUserAnswer('');
    setFeedback({ message: '', type: '' });
  };

  // 游戏结束处理
  const handleGameEnd = () => {
    const duration = Date.now() - gameState.startTime;
    const accuracy = gameState.totalQuestions > 0 
      ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100) 
      : 0;

    // 保存游戏记录
    addRecord({
      gameType: 'base-conversion',
      score: gameState.score,
      level: gameState.level,
      accuracy,
      duration,
      streak: gameState.streak,
    });

    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      gameOver: true,
    }));
  };

  // 检查答案
  const checkAnswer = () => {
    if (!gameState.currentChallenge) return;
    
    const userAnswerUpper = userAnswer.toUpperCase().replace(/^0[XBO]/, '');
    const correctAnswer = gameState.currentChallenge.answer;
    const correct = userAnswerUpper === correctAnswer;
    
    const newTotalQuestions = gameState.totalQuestions + 1;
    const newCorrectAnswers = correct ? gameState.correctAnswers + 1 : gameState.correctAnswers;
    
    if (correct) {
      const basePoints = gameState.level * 15;
      const streakBonus = gameState.streak * 5;
      const timeBonus = Math.floor(gameState.timeRemaining / 5) * 2;
      const points = basePoints + streakBonus + timeBonus;
      
      const newStreak = gameState.streak + 1;
      const newScore = gameState.score + points;
      const newLevel = Math.min(4, Math.floor(newScore / 150) + 1);
      
      setFeedback({
        message: `正确！+${points}分 (基础${basePoints} + 连击${streakBonus} + 时间${timeBonus})`,
        type: 'success',
      });
      
      // 生成新题目
      setTimeout(() => {
        const newChallenge = generateChallenge(newLevel);
        setGameState(prev => ({
          ...prev,
          score: newScore,
          level: newLevel,
          currentChallenge: newChallenge,
          streak: newStreak,
          totalQuestions: newTotalQuestions,
          correctAnswers: newCorrectAnswers,
        }));
        setUserAnswer('');
        setFeedback({ message: '', type: '' });
      }, 2000);
    } else {
      setFeedback({
        message: `错误！正确答案是 ${correctAnswer}`,
        type: 'error',
      });
      
      // 重置连击
      setTimeout(() => {
        const newChallenge = generateChallenge(gameState.level);
        setGameState(prev => ({
          ...prev,
          currentChallenge: newChallenge,
          streak: 0,
          totalQuestions: newTotalQuestions,
          correctAnswers: newCorrectAnswers,
        }));
        setUserAnswer('');
        setFeedback({ message: '', type: '' });
      }, 2500);
    }
  };

  // 倒计时
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (gameState.isPlaying && gameState.timeRemaining > 0 && !feedback.message) {
      timer = setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
        }));
      }, 1000);
    } else if (gameState.timeRemaining === 0 && gameState.isPlaying) {
      handleGameEnd();
    }
    
    return () => clearTimeout(timer);
  }, [gameState.timeRemaining, gameState.isPlaying, feedback.message]);

  // 处理键盘输入
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && userAnswer && gameState.isPlaying && !feedback.message) {
      checkAnswer();
    }
  };

  // 计算准确率
  const accuracy = gameState.totalQuestions > 0 ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100) : 0;

  // 获取历史最佳成绩
  const bestScore = getBestScore('base-conversion');
  const averageAccuracy = getAverageAccuracy('base-conversion');

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-matrix-green font-mono mb-2">
          进制转换挑战
        </h2>
        <p className="text-gray-300">
          在不同进制之间快速转换，挑战你的计算能力！
        </p>
        {bestScore > 0 && (
          <div className="mt-2 text-sm text-matrix-blue">
            历史最佳: {bestScore}分 | 平均准确率: {averageAccuracy}%
          </div>
        )}
      </div>

      {/* 游戏状态栏 */}
      {gameState.isPlaying && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          <div className="digital-display text-center">
            <div className="text-xs text-gray-400">得分</div>
            <div className="text-lg font-bold">{gameState.score}</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-xs text-gray-400">等级</div>
            <div className="text-lg font-bold">L{gameState.level}</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-xs text-gray-400">连击</div>
            <div className="text-lg font-bold">x{gameState.streak}</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-xs text-gray-400">准确率</div>
            <div className="text-lg font-bold">{accuracy}%</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-xs text-gray-400">时间</div>
            <div className={`text-lg font-bold ${gameState.timeRemaining <= 15 ? 'text-red-400' : ''}`}>
              <Clock className="inline mr-1" size={14} />
              {gameState.timeRemaining}s
            </div>
          </div>
        </div>
      )}

      {/* 游戏区域 */}
      <div className="card-matrix bg-matrix-gray p-8 rounded-lg text-center">
        {!gameState.isPlaying && !gameState.gameOver && (
          <div>
            <div className="text-6xl mb-6">🔢</div>
            <h3 className="text-2xl font-bold text-matrix-green mb-4">
              进制转换大师
            </h3>
            <p className="text-gray-300 mb-6">
              挑战不同进制之间的数值转换！
              <br />
              从简单的二进制-十进制开始，逐步解锁更多进制。
            </p>
            <div className="mb-6 text-sm text-gray-400">
              <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
                <div>等级1: 二进制 ↔ 十进制</div>
                <div>等级2: + 八进制</div>
                <div>等级3: + 十六进制</div>
                <div>等级4: 全部进制混合</div>
              </div>
            </div>
            <button
              onClick={startGame}
              className="btn-matrix bg-matrix-green text-black px-8 py-3 rounded-lg font-bold hover:bg-matrix-dark-green transition-colors"
            >
              <Play className="inline mr-2" size={20} />
              开始挑战
            </button>
          </div>
        )}

        {gameState.isPlaying && gameState.currentChallenge && (
          <div>
            <div className="mb-6">
              <div className="text-sm text-gray-400 mb-2">
                将 <span className="text-matrix-blue font-bold">{gameState.currentChallenge.fromBase}</span> 转换为 <span className="text-matrix-orange font-bold">{gameState.currentChallenge.toBase}</span>
              </div>
              <div className="text-3xl md:text-5xl font-mono font-bold text-matrix-blue glow mb-6">
                {gameState.currentChallenge.question}
                <sub className="text-sm text-gray-400 ml-1">
                  ({bases.find(b => b.name === gameState.currentChallenge?.fromBase)?.value})
                </sub>
              </div>
            </div>

            {feedback.message ? (
              <div className={`text-lg font-bold mb-4 ${
                feedback.type === 'success' ? 'text-matrix-green' : 'text-red-400'
              }`}>
                {feedback.message}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={`输入${gameState.currentChallenge.toBase}数值`}
                  className="input-matrix text-center text-2xl p-4 rounded-lg mb-4 w-full max-w-xs font-mono"
                  autoFocus
                />
                <br />
                <button
                  onClick={checkAnswer}
                  disabled={!userAnswer}
                  className="btn-matrix bg-matrix-blue text-black px-6 py-2 rounded-lg font-bold hover:bg-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Target className="inline mr-2" size={16} />
                  确认答案
                </button>
              </div>
            )}
          </div>
        )}

        {gameState.gameOver && (
          <div>
            <div className="text-6xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold text-matrix-orange mb-4">
              挑战完成！
            </h3>
            <div className="space-y-2 mb-6 text-lg">
              <div>最终得分: <span className="text-matrix-green font-bold">{gameState.score}</span></div>
              <div>达到等级: <span className="text-matrix-blue font-bold">L{gameState.level}</span></div>
              <div>最高连击: <span className="text-matrix-orange font-bold">x{gameState.streak}</span></div>
              <div>总准确率: <span className="text-matrix-purple font-bold">{accuracy}%</span></div>
              <div className="text-sm text-gray-400">
                答对 {gameState.correctAnswers} / {gameState.totalQuestions} 题
              </div>
            </div>
            <div className="space-x-4">
              <button
                onClick={startGame}
                className="btn-matrix bg-matrix-green text-black px-6 py-2 rounded-lg font-bold hover:bg-matrix-dark-green transition-colors"
              >
                <Play className="inline mr-2" size={16} />
                再来一局
              </button>
              <button
                onClick={resetGame}
                className="btn-matrix bg-gray-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-500 transition-colors"
              >
                <RotateCcw className="inline mr-2" size={16} />
                返回主页
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 游戏说明 */}
      <div className="mt-8 card-matrix bg-matrix-gray p-4 rounded-lg">
        <h4 className="text-matrix-green font-mono font-bold mb-3">
          <Zap className="inline mr-2" size={16} />
          游戏规则
        </h4>
        <div className="text-sm text-gray-300 space-y-1">
          <p>• 将给定进制的数值转换为目标进制</p>
          <p>• 答对得分，连续答对有额外奖励</p>
          <p>• 剩余时间越多，时间奖励越高</p>
          <p>• 等级提升解锁更多进制组合</p>
          <p>• 十六进制使用 A-F 表示 10-15</p>
        </div>
      </div>
    </div>
  );
};

export default BaseConversionChallenge;