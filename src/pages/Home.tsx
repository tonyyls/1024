import React from 'react';
import HeroSection from '../components/HeroSection';
import NumberConverter from '../components/NumberConverter';
import DigitalRain from '../components/DigitalRain';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* 数字雨背景 */}
      <DigitalRain />
      
      {/* 主要内容 */}
      <div className="relative z-10">
        {/* Hero区域 */}
        <HeroSection />
        
        {/* 进制转换器区域 */}
        <section className="py-16 bg-black/80">
          <NumberConverter />
        </section>
        
        {/* 程序员文化区域 */}
        <section className="py-16 bg-matrix-gray/50">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-matrix-green font-mono mb-8">
              程序员的世界
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card-matrix bg-black/60 p-6 rounded-lg">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-matrix-blue mb-2">创新驱动</h3>
                <p className="text-gray-300 text-sm">
                  用代码改变世界，让技术服务人类
                </p>
              </div>
              <div className="card-matrix bg-black/60 p-6 rounded-lg">
                <div className="text-4xl mb-4">💻</div>
                <h3 className="text-xl font-bold text-matrix-orange mb-2">逻辑思维</h3>
                <p className="text-gray-300 text-sm">
                  严谨的逻辑，优雅的算法，完美的实现
                </p>
              </div>
              <div className="card-matrix bg-black/60 p-6 rounded-lg">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-xl font-bold text-purple-400 mb-2">持续学习</h3>
                <p className="text-gray-300 text-sm">
                  技术日新月异，学习永不止步
                </p>
              </div>
            </div>
            
            {/* 经典程序员语录 */}
            <div className="mt-12 card-matrix bg-black/60 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-matrix-green font-mono mb-4">
                经典语录
              </h3>
              <div className="space-y-3 text-gray-300 font-mono text-sm">
                <p>"Talk is cheap. Show me the code." - Linus Torvalds</p>
                <p>"Code is poetry." - WordPress</p>
                <p>"First, solve the problem. Then, write the code." - John Johnson</p>
                <p>"程序员的浪漫，就是把复杂的世界用简单的代码表达。"</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;