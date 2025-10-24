import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code, Gamepad2, Info } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '主页', icon: Code },
    { path: '/games', label: '游戏', icon: Gamepad2 },
    { path: '/about', label: '关于', icon: Info },
  ];

  return (
    <header className="bg-black border-b border-green-400 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-green-400 font-mono text-2xl font-bold">
              &lt;1024/&gt;
            </div>
            <span className="text-green-400 text-sm hidden sm:block">
              程序员节
            </span>
          </Link>

          <nav className="flex space-x-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-3 py-2 rounded transition-all ${
                  location.pathname === path
                    ? 'bg-green-400 text-black'
                    : 'text-green-400 hover:bg-green-400/10 hover:text-green-300'
                }`}
              >
                <Icon size={18} />
                <span className="hidden sm:block">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;