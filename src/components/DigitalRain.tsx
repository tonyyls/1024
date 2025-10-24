import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  speed: number;
  char: string;
  opacity: number;
}

const DigitalRain: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);

  // 数字和字符集合
  const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン1024';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布大小
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 初始化粒子
    const initParticles = () => {
      particlesRef.current = [];
      const columns = Math.floor(canvas.width / 20);
      
      for (let i = 0; i < columns; i++) {
        particlesRef.current.push({
          x: i * 20,
          y: Math.random() * canvas.height,
          speed: Math.random() * 3 + 1,
          char: characters[Math.floor(Math.random() * characters.length)],
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    initParticles();

    // 动画循环
    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = '16px JetBrains Mono, Monaco, monospace';
      
      particlesRef.current.forEach((particle, index) => {
        // 设置颜色和透明度
        const greenIntensity = Math.floor(particle.opacity * 255);
        ctx.fillStyle = `rgba(0, ${greenIntensity}, 65, ${particle.opacity})`;
        
        // 绘制字符
        ctx.fillText(particle.char, particle.x, particle.y);
        
        // 更新位置
        particle.y += particle.speed;
        
        // 随机改变字符
        if (Math.random() < 0.02) {
          particle.char = characters[Math.floor(Math.random() * characters.length)];
        }
        
        // 重置粒子位置
        if (particle.y > canvas.height) {
          particle.y = -20;
          particle.x = Math.floor(Math.random() * (canvas.width / 20)) * 20;
          particle.speed = Math.random() * 3 + 1;
          particle.opacity = Math.random() * 0.5 + 0.1;
        }
        
        // 添加一些特殊的1024字符
        if (Math.random() < 0.001) {
          particle.char = '1024'[Math.floor(Math.random() * 4)];
          particle.opacity = 0.8;
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="digital-rain fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
};

export default DigitalRain;