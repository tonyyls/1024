import React, { useState, useEffect } from 'react';
import { Calculator, Copy, Check } from 'lucide-react';

interface ConversionResult {
  decimal: number;
  binary: string;
  octal: string;
  hexadecimal: string;
}

const NumberConverter: React.FC = () => {
  const [inputValue, setInputValue] = useState('1024');
  const [inputBase, setInputBase] = useState('decimal');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bases = [
    { key: 'decimal', label: '十进制', placeholder: '输入十进制数字' },
    { key: 'binary', label: '二进制', placeholder: '输入二进制数字 (0,1)' },
    { key: 'octal', label: '八进制', placeholder: '输入八进制数字 (0-7)' },
    { key: 'hexadecimal', label: '十六进制', placeholder: '输入十六进制数字 (0-9,A-F)' },
  ];

  const validateInput = (value: string, base: string): boolean => {
    if (!value.trim()) return false;
    
    switch (base) {
      case 'decimal':
        return /^\d+$/.test(value);
      case 'binary':
        return /^[01]+$/.test(value);
      case 'octal':
        return /^[0-7]+$/.test(value);
      case 'hexadecimal':
        return /^[0-9A-Fa-f]+$/.test(value);
      default:
        return false;
    }
  };

  const convertNumber = (value: string, fromBase: string): ConversionResult | null => {
    if (!validateInput(value, fromBase)) {
      return null;
    }

    let decimal: number;
    
    switch (fromBase) {
      case 'decimal':
        decimal = parseInt(value, 10);
        break;
      case 'binary':
        decimal = parseInt(value, 2);
        break;
      case 'octal':
        decimal = parseInt(value, 8);
        break;
      case 'hexadecimal':
        decimal = parseInt(value, 16);
        break;
      default:
        return null;
    }

    if (isNaN(decimal) || decimal < 0) {
      return null;
    }

    return {
      decimal,
      binary: decimal.toString(2),
      octal: decimal.toString(8),
      hexadecimal: decimal.toString(16).toUpperCase(),
    };
  };

  useEffect(() => {
    if (inputValue.trim()) {
      if (validateInput(inputValue, inputBase)) {
        const converted = convertNumber(inputValue, inputBase);
        if (converted) {
          setResult(converted);
          setError('');
        } else {
          setError('转换失败');
        }
      } else {
        setError('输入格式不正确');
        setResult(null);
      }
    } else {
      setResult(null);
      setError('');
    }
  }, [inputValue, inputBase]);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  const resultFields = [
    { key: 'decimal', label: '十进制', color: 'text-matrix-green' },
    { key: 'binary', label: '二进制', color: 'text-matrix-blue' },
    { key: 'octal', label: '八进制', color: 'text-matrix-orange' },
    { key: 'hexadecimal', label: '十六进制', color: 'text-purple-400' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Calculator className="text-matrix-green mr-3" size={32} />
          <h2 className="text-3xl font-bold text-matrix-green font-mono">
            进制转换器
          </h2>
        </div>
        <p className="text-gray-300">
          支持二进制、八进制、十进制、十六进制之间的相互转换
        </p>
      </div>

      {/* 输入区域 */}
      <div className="card-matrix bg-matrix-gray p-6 rounded-lg mb-6">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-matrix-green font-mono mb-2">
              输入进制
            </label>
            <select
              value={inputBase}
              onChange={(e) => setInputBase(e.target.value)}
              className="w-full input-matrix p-3 rounded focus:ring-2 focus:ring-matrix-green"
            >
              {bases.map((base) => (
                <option key={base.key} value={base.key}>
                  {base.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-matrix-green font-mono mb-2">
              输入数值
            </label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value.trim())}
              placeholder={bases.find(b => b.key === inputBase)?.placeholder}
              className="w-full input-matrix p-3 rounded focus:ring-2 focus:ring-matrix-green font-mono"
            />
          </div>
        </div>
        
        {error && (
          <div className="text-red-400 text-sm font-mono bg-red-900/20 p-2 rounded">
            ⚠️ {error}
          </div>
        )}
      </div>

      {/* 结果显示区域 */}
      {result && (
        <div className="grid md:grid-cols-2 gap-4">
          {resultFields.map((field) => (
            <div
              key={field.key}
              className="card-matrix bg-matrix-gray p-4 rounded-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">{field.label}</span>
                <button
                  onClick={() => copyToClipboard(result[field.key as keyof ConversionResult].toString(), field.key)}
                  className="text-gray-400 hover:text-matrix-green transition-colors"
                  title="复制"
                >
                  {copiedField === field.key ? (
                    <Check size={16} className="text-matrix-green" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
              <div className={`text-xl font-mono font-bold ${field.color} break-all`}>
                {result[field.key as keyof ConversionResult]}
              </div>
              {field.key === 'decimal' && (
                <div className="text-xs text-gray-500 mt-1">
                  {result.decimal.toLocaleString()} (带千分位)
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 示例和提示 */}
      <div className="mt-8 card-matrix bg-matrix-gray p-4 rounded-lg">
        <h3 className="text-matrix-green font-mono font-bold mb-3">💡 使用提示</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
          <div>
            <h4 className="text-matrix-blue font-mono mb-2">输入格式：</h4>
            <ul className="space-y-1 font-mono">
              <li>• 十进制: 0-9 (如: 1024)</li>
              <li>• 二进制: 0,1 (如: 10000000000)</li>
              <li>• 八进制: 0-7 (如: 2000)</li>
              <li>• 十六进制: 0-9,A-F (如: 400)</li>
            </ul>
          </div>
          <div>
            <h4 className="text-matrix-orange font-mono mb-2">经典数字：</h4>
            <ul className="space-y-1 font-mono">
              <li>• 1024 = 2¹⁰ (程序员节)</li>
              <li>• 255 = 2⁸-1 (字节最大值)</li>
              <li>• 65536 = 2¹⁶ (端口数量)</li>
              <li>• 42 (生命的答案)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumberConverter;