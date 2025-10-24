import React from 'react';
import { Calendar, Code, Heart, Github, Star, Users } from 'lucide-react';
import GameStats from '../components/GameStats';

const About: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-matrix-green font-mono mb-4">
            关于 1024 程序员节
          </h1>
          <p className="text-xl text-gray-300">
            致敬每一位改变世界的程序员
          </p>
        </div>

        {/* 1024程序员节介绍 */}
        <div className="card-matrix bg-matrix-gray p-8 rounded-lg mb-8">
          <div className="flex items-center mb-6">
            <Calendar className="text-matrix-blue mr-3" size={32} />
            <h2 className="text-2xl font-bold text-matrix-green">程序员节的由来</h2>
          </div>
          
          <div className="space-y-4 text-gray-300">
            <p>
              <span className="text-matrix-orange font-bold">1024</span> 是 2 的 10 次方，
              在计算机科学中具有特殊意义。它代表着：
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 my-6">
              <div className="bg-matrix-dark-gray p-4 rounded-lg">
                <h3 className="text-matrix-blue font-bold mb-2">🔢 数学意义</h3>
                <p className="text-sm">2¹⁰ = 1024，二进制的完美体现</p>
              </div>
              <div className="bg-matrix-dark-gray p-4 rounded-lg">
                <h3 className="text-matrix-blue font-bold mb-2">💾 存储单位</h3>
                <p className="text-sm">1KB = 1024 字节，计算机存储的基础</p>
              </div>
              <div className="bg-matrix-dark-gray p-4 rounded-lg">
                <h3 className="text-matrix-blue font-bold mb-2">🎯 程序员文化</h3>
                <p className="text-sm">象征着程序员的逻辑思维和精确性</p>
              </div>
              <div className="bg-matrix-dark-gray p-4 rounded-lg">
                <h3 className="text-matrix-blue font-bold mb-2">🌟 节日意义</h3>
                <p className="text-sm">10月24日，属于程序员的专属节日</p>
              </div>
            </div>

            <p>
              每年的 <span className="text-matrix-green font-bold">10月24日</span>，
              全世界的程序员都会庆祝这个特殊的日子，分享代码、交流技术、展示创意。
            </p>
          </div>
        </div>



        {/* 游戏统计组件 */}
        <GameStats />

        {/* 致敬程序员 */}
        <div className="card-matrix bg-matrix-gray p-8 rounded-lg mb-8">
          <div className="flex items-center mb-6">
            <Heart className="text-red-400 mr-3" size={32} />
            <h2 className="text-2xl font-bold text-matrix-green">致敬程序员</h2>
          </div>
          
          <div className="text-center space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-matrix-dark-gray p-6 rounded-lg">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-matrix-blue font-bold mb-2">创新驱动</h3>
                <p className="text-sm text-gray-300">
                  用代码改变世界，用创意点亮未来
                </p>
              </div>
              
              <div className="bg-matrix-dark-gray p-6 rounded-lg">
                <div className="text-4xl mb-4">🧠</div>
                <h3 className="text-matrix-orange font-bold mb-2">逻辑思维</h3>
                <p className="text-sm text-gray-300">
                  严谨的逻辑，精确的算法，完美的实现
                </p>
              </div>
              
              <div className="bg-matrix-dark-gray p-6 rounded-lg">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-matrix-purple font-bold mb-2">持续学习</h3>
                <p className="text-sm text-gray-300">
                  技术日新月异，学习永不停歇
                </p>
              </div>
            </div>
            
            <div className="border-t border-matrix-green/30 pt-6">
              <blockquote className="text-lg italic text-gray-300 mb-4">
                "程序员是现代社会的建筑师，<br />
                用代码构建着数字世界的每一个角落。"
              </blockquote>
              <p className="text-matrix-green font-mono">
                Happy 1024 Programmer's Day! 🎉
              </p>
            </div>
          </div>
        </div>

        {/* 项目信息 */}
        <div className="text-center text-gray-400 text-sm">
          <div className="flex justify-center items-center space-x-6 mb-4">
            <div className="flex items-center">
              <Star className="mr-1" size={16} />
              <span>Made with ❤️ for Programmers</span>
            </div>
            <div className="flex items-center">
              <Users className="mr-1" size={16} />
              <span>1024 Programmer's Day {currentYear}</span>
            </div>
          </div>
          <p>
            © {currentYear} 1024 程序员节互动网页 | 
            <span className="text-matrix-green"> 致敬每一位程序员</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;