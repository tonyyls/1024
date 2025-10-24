import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Trophy, Clock } from 'lucide-react';
import { useGameRecords } from '../hooks/useLocalStorage';

interface GameState {
  score: number;
  level: number;
  currentQuestion: {
    binary: string;
    answer: number;
  };
  timeRemaining: number;
  isPlaying: boolean;
  gameOver: boolean;
  streak: number;
  startTime: number;
  totalQuestions: number;
  correctAnswers: number;
}

const BinaryGuessGame: React.FC = () => {
  const { addRecord, getBestScore, getAverageAccuracy } = useGameRecords();
  
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    level: 1,
    currentQuestion: { binary: '', answer: 0 },
    timeRemaining: 30,
    isPlaying: false,
    gameOver: false,
    streak: 0,
    startTime: 0,
    totalQuestions: 0,
    correctAnswers: 0,
  });
  
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | '' }>({
    message: '',
    type: '',
  });

  // 生成随机二进制数
  const generateRandomBinary = (level: number) => {
    const maxBits = Math.min(4 + level, 10); // 最多10位
    const minBits = Math.max(3, level);
    const bits = Math.floor(Math.random() * (maxBits - minBits + 1)) + minBits;
    const decimal = Math.floor(Math.random() * (Math.pow(2, bits) - 1)) + 1;
    const binary = decimal.toString(2);
    
    return { binary, answer: decimal };
  };

  // 开始游戏
  const startGame = () => {
    const newQuestion = generateRandomBinary(1);
    setGameState({
      score: 0,
      level: 1,
      currentQuestion: newQuestion,
      timeRemaining: 30,
      isPlaying: true,
      gameOver: false,
      streak: 0,
      startTime: Date.now(),
      totalQuestions: 0,
      correctAnswers: 0,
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
      timeRemaining: 30,
    }));
    setUserAnswer('');
    setFeedback({ message: '', type: '' });
  };

  // 检查答案
  const checkAnswer = () => {
    const answer = parseInt(userAnswer);
    const correct = answer === gameState.currentQuestion.answer;
    const newTotalQuestions = gameState.totalQuestions + 1;
    const newCorrectAnswers = correct ? gameState.correctAnswers + 1 : gameState.correctAnswers;
    
    if (correct) {
      const points = gameState.level * 10 + (gameState.streak * 5);
      const newStreak = gameState.streak + 1;
      const newScore = gameState.score + points;
      const newLevel = Math.floor(newScore / 100) + 1;
      
      setFeedback({
        message: `正确！+${points}分 (连击 x${newStreak})`,
        type: 'success',
      });
      
      // 生成新题目
      setTimeout(() => {
        const newQuestion = generateRandomBinary(newLevel);
        setGameState(prev => ({
          ...prev,
          score: newScore,
          level: newLevel,
          currentQuestion: newQuestion,
          streak: newStreak,
          timeRemaining: Math.max(15, 30 - newLevel), // 随等级增加时间减少
          totalQuestions: newTotalQuestions,
          correctAnswers: newCorrectAnswers,
        }));
        setUserAnswer('');
        setFeedback({ message: '', type: '' });
      }, 1500);
    } else {
      setFeedback({
        message: `错误！正确答案是 ${gameState.currentQuestion.answer}`,
        type: 'error',
      });
      
      // 重置连击
      setTimeout(() => {
        const newQuestion = generateRandomBinary(gameState.level);
        setGameState(prev => ({
          ...prev,
          currentQuestion: newQuestion,
          streak: 0,
          totalQuestions: newTotalQuestions,
          correctAnswers: newCorrectAnswers,
        }));
        setUserAnswer('');
        setFeedback({ message: '', type: '' });
      }, 2000);
    }
  };

  // 游戏结束处理
  const handleGameEnd = () => {
    const duration = Date.now() - gameState.startTime;
    const accuracy = gameState.totalQuestions > 0 
      ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100) 
      : 0;

    // 保存游戏记录
    addRecord({
      gameType: 'binary-guess',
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

  // 获取历史最佳成绩
  const bestScore = getBestScore('binary-guess');
  const averageAccuracy = getAverageAccuracy('binary-guess');

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-matrix-green font-mono mb-2">
          二进制猜数字
        </h2>
        <p className="text-gray-300">
          看到二进制数，快速说出对应的十进制数值！
        </p>
        {bestScore > 0 && (
          <div className="mt-2 text-sm text-matrix-blue">
            历史最佳: {bestScore}分 | 平均准确率: {averageAccuracy}%
          </div>
        )}
      </div>

      {/* 游戏状态栏 */}
      {gameState.isPlaying && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="digital-display text-center">
            <div className="text-sm text-gray-400">得分</div>
            <div className="text-xl font-bold">{gameState.score}</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-sm text-gray-400">等级</div>
            <div className="text-xl font-bold">{gameState.level}</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-sm text-gray-400">连击</div>
            <div className="text-xl font-bold">x{gameState.streak}</div>
          </div>
          <div className="digital-display text-center">
            <div className="text-sm text-gray-400">时间</div>
            <div className={`text-xl font-bold ${gameState.timeRemaining <= 10 ? 'text-red-400' : ''}`}>
              <Clock className="inline mr-1" size={16} />
              {gameState.timeRemaining}s
            </div>
          </div>
        </div>
      )}

      {/* 游戏区域 */}
      <div className="card-matrix bg-matrix-gray p-8 rounded-lg text-center">
        {!gameState.isPlaying && !gameState.gameOver && (
          <div>
            <div className="text-6xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold text-matrix-green mb-4">
              准备开始挑战？
            </h3>
            <p className="text-gray-300 mb-6">
              将会显示二进制数，你需要快速输入对应的十进制数值。
              <br />
              答对得分，连击有额外奖励！
            </p>
            <button
              onClick={startGame}
              className="btn-matrix bg-matrix-green text-black px-8 py-3 rounded-lg font-bold hover:bg-matrix-dark-green transition-colors"
            >
              <Play className="inline mr-2" size={20} />
              开始游戏
            </button>
          </div>
        )}

        {gameState.isPlaying && (
          <div>
            <div className="mb-6">
              <div className="text-sm text-gray-400 mb-2">二进制数：</div>
              <div className="text-4xl md:text-6xl font-mono font-bold text-matrix-blue glow mb-6">
                {gameState.currentQuestion.binary}
              </div>
            </div>

            {feedback.message ? (
              <div className={`text-xl font-bold mb-4 ${
                feedback.type === 'success' ? 'text-matrix-green' : 'text-red-400'
              }`}>
                {feedback.message}
              </div>
            ) : (
              <div>
                <input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入十进制数值"
                  className="input-matrix text-center text-2xl p-4 rounded-lg mb-4 w-full max-w-xs"
                  autoFocus
                />
                <br />
                <button
                  onClick={checkAnswer}
                  disabled={!userAnswer}
                  className="btn-matrix bg-matrix-blue text-black px-6 py-2 rounded-lg font-bold hover:bg-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  确认答案
                </button>
              </div>
            )}
          </div>
        )}

        {gameState.gameOver && (
          <div>
            <div className="text-6xl mb-6">🏆</div>
            <h3 className="text-2xl font-bold text-matrix-orange mb-4">
              游戏结束！
            </h3>
            <div className="space-y-2 mb-6 text-lg">
              <div>最终得分: <span className="text-matrix-green font-bold">{gameState.score}</span></div>
              <div>达到等级: <span className="text-matrix-blue font-bold">{gameState.level}</span></div>
              <div>最高连击: <span className="text-matrix-orange font-bold">x{gameState.streak}</span></div>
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
        <h4 className="text-matrix-green font-mono font-bold mb-3">🎮 游戏规则</h4>
        <div className="text-sm text-gray-300 space-y-1">
          <p>• 看到二进制数，输入对应的十进制数值</p>
          <p>• 答对得分，连续答对有额外奖励</p>
          <p>• 等级越高，题目难度越大，时间越紧张</p>
          <p>• 时间用完游戏结束</p>
        </div>
      </div>
    </div>
  );
};

export default BinaryGuessGame;