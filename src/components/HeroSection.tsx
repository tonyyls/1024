import React, { useEffect, useState } from 'react';

const HeroSection: React.FC = () => {
  const [displayNumber, setDisplayNumber] = useState('1024');
  const [currentBase, setCurrentBase] = useState('decimal');

  const numberRepresentations = {
    decimal: { value: '1024', label: '十进制', color: 'text-matrix-green' },
    binary: { value: '10000000000', label: '二进制', color: 'text-matrix-blue' },
    octal: { value: '2000', label: '八进制', color: 'text-matrix-orange' },
    hexadecimal: { value: '400', label: '十六进制', color: 'text-purple-400' },
  };

  const bases = Object.keys(numberRepresentations) as Array<keyof typeof numberRepresentations>;

  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = bases.indexOf(currentBase as keyof typeof numberRepresentations);
      const nextIndex = (currentIndex + 1) % bases.length;
      const nextBase = bases[nextIndex];
      setCurrentBase(nextBase);
      setDisplayNumber(numberRepresentations[nextBase].value);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentBase]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景粒子效果 */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 px-4">
        {/* 主标题 */}
        <h1 className="text-6xl md:text-8xl font-bold font-mono mb-4 glow animate-glow-pulse">
          {displayNumber}
        </h1>
        
        {/* 进制标签 */}
        <div className={`text-xl md:text-2xl mb-8 ${numberRepresentations[currentBase as keyof typeof numberRepresentations].color} transition-colors duration-500`}>
          {numberRepresentations[currentBase as keyof typeof numberRepresentations].label}
        </div>

        {/* 程序员节标题 */}
        <div className="text-3xl md:text-5xl font-bold text-matrix-green mb-6 typewriter">
          程序员节快乐！
        </div>

        {/* 副标题 */}
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          1024 = 2¹⁰，程序员的专属节日
          <br />
          <span className="text-matrix-green font-mono">// 世界上有10种人：懂二进制的和不懂二进制的</span>
        </p>

        {/* 所有进制表示 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {Object.entries(numberRepresentations).map(([base, info]) => (
            <div
              key={base}
              className={`card-matrix bg-matrix-gray p-4 rounded-lg ${
                currentBase === base ? 'glow-border' : ''
              }`}
            >
              <div className="text-sm text-gray-400 mb-1">{info.label}</div>
              <div className={`text-xl font-mono font-bold ${info.color}`}>
                {info.value}
              </div>
            </div>
          ))}
        </div>

        {/* 程序员文化元素 */}
        <div className="mt-12 text-matrix-green font-mono text-sm space-y-2">
          <div>console.log("Hello, 1024!");</div>
          <div>print("Happy Programmers' Day!")</div>
          <div>System.out.println("Code with ❤️");</div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;