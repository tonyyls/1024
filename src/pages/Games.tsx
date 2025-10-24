import React, { useState } from 'react';
import { Gamepad2, Binary, Calculator, ArrowLeft } from 'lucide-react';
import BinaryGuessGame from '../components/BinaryGuessGame';
import BaseConversionChallenge from '../components/BaseConversionChallenge';

type GameType = 'menu' | 'binary-guess' | 'base-conversion';

const Games: React.FC = () => {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');

  const renderGameMenu = () => (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-matrix-green font-mono mb-4">
            程序员游戏中心
          </h1>
          <p className="text-xl text-gray-300">
            挑战你的编程思维，在游戏中提升技能！
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* 二进制猜数字游戏 */}
          <div className="card-matrix bg-matrix-gray p-8 rounded-lg hover:scale-105 transition-transform cursor-pointer"
               onClick={() => setCurrentGame('binary-guess')}>
            <div className="text-center">
              <div className="text-6xl mb-6">
                <Binary className="mx-auto text-matrix-blue" size={80} />
              </div>
              <h3 className="text-2xl font-bold text-matrix-green mb-4">
                二进制猜数字
              </h3>
              <p className="text-gray-300 mb-6">
                看到二进制数，快速说出对应的十进制数值！
                考验你的二进制转换速度和准确性。
              </p>
              <div className="space-y-2 text-sm text-gray-400 mb-6">
                <div className="flex justify-between">
                  <span>难度:</span>
                  <span className="text-matrix-orange">⭐⭐⭐</span>
                </div>
                <div className="flex justify-between">
                  <span>技能:</span>
                  <span className="text-matrix-blue">二进制转换</span>
                </div>
                <div className="flex justify-between">
                  <span>模式:</span>
                  <span className="text-matrix-green">计时挑战</span>
                </div>
              </div>
              <button className="btn-matrix bg-matrix-blue text-black px-6 py-3 rounded-lg font-bold hover:bg-blue-400 transition-colors w-full">
                开始游戏
              </button>
            </div>
          </div>

          {/* 进制转换挑战 */}
          <div className="card-matrix bg-matrix-gray p-8 rounded-lg hover:scale-105 transition-transform cursor-pointer"
               onClick={() => setCurrentGame('base-conversion')}>
            <div className="text-center">
              <div className="text-6xl mb-6">
                <Calculator className="mx-auto text-matrix-orange" size={80} />
              </div>
              <h3 className="text-2xl font-bold text-matrix-green mb-4">
                进制转换挑战
              </h3>
              <p className="text-gray-300 mb-6">
                在二进制、八进制、十进制、十六进制之间快速转换，
                挑战你的数学计算能力！
              </p>
              <div className="space-y-2 text-sm text-gray-400 mb-6">
                <div className="flex justify-between">
                  <span>难度:</span>
                  <span className="text-matrix-orange">⭐⭐⭐⭐</span>
                </div>
                <div className="flex justify-between">
                  <span>技能:</span>
                  <span className="text-matrix-blue">进制转换</span>
                </div>
                <div className="flex justify-between">
                  <span>模式:</span>
                  <span className="text-matrix-green">升级挑战</span>
                </div>
              </div>
              <button className="btn-matrix bg-matrix-orange text-black px-6 py-3 rounded-lg font-bold hover:bg-orange-400 transition-colors w-full">
                开始挑战
              </button>
            </div>
          </div>
        </div>

        {/* 游戏统计 */}
        <div className="mt-12 card-matrix bg-matrix-gray p-6 rounded-lg">
          <h3 className="text-xl font-bold text-matrix-green mb-4 text-center">
            <Gamepad2 className="inline mr-2" size={24} />
            游戏特色
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">🧠</div>
              <h4 className="font-bold text-matrix-blue mb-2">思维训练</h4>
              <p className="text-sm text-gray-300">
                提升逻辑思维和数学计算能力
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-bold text-matrix-orange mb-2">反应速度</h4>
              <p className="text-sm text-gray-300">
                在时间压力下快速做出正确判断
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">🏆</div>
              <h4 className="font-bold text-matrix-green mb-2">成就系统</h4>
              <p className="text-sm text-gray-300">
                连击奖励和等级提升机制
              </p>
            </div>
          </div>
        </div>

        {/* 程序员名言 */}
        <div className="mt-8 text-center">
          <blockquote className="text-lg italic text-gray-400">
            "There are only 10 types of people in the world: <br />
            those who understand binary and those who don't."
          </blockquote>
          <p className="text-sm text-matrix-green mt-2">- 程序员经典笑话</p>
        </div>
      </div>
    </div>
  );

  const renderCurrentGame = () => {
    switch (currentGame) {
      case 'binary-guess':
        return (
          <div className="min-h-screen bg-black text-white">
            <div className="p-4">
              <button
                onClick={() => setCurrentGame('menu')}
                className="btn-matrix bg-gray-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-500 transition-colors mb-4"
              >
                <ArrowLeft className="inline mr-2" size={16} />
                返回游戏菜单
              </button>
            </div>
            <BinaryGuessGame />
          </div>
        );
      case 'base-conversion':
        return (
          <div className="min-h-screen bg-black text-white">
            <div className="p-4">
              <button
                onClick={() => setCurrentGame('menu')}
                className="btn-matrix bg-gray-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-500 transition-colors mb-4"
              >
                <ArrowLeft className="inline mr-2" size={16} />
                返回游戏菜单
              </button>
            </div>
            <BaseConversionChallenge />
          </div>
        );
      default:
        return renderGameMenu();
    }
  };

  return renderCurrentGame();
};

export default Games;