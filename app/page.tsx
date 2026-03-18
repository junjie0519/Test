'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

export default function Home() {
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [referenceImageUrl, setReferenceImageUrl] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReferenceImage(file);
      setReferenceImageUrl(URL.createObjectURL(file));
    }
  };

  const handleGenerate = async () => {
    if (!referenceImage) {
      alert('请先上传参考图片');
      return;
    }
    if (!prompt) {
      alert('请输入描述你的设计需求');
      return;
    }

    setIsGenerating(true);
    
    // 这里模拟AI生成，实际接入你需要的AI API
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 2000));
      // 这里先用占位图，实际替换为API返回结果
      setGeneratedImage('https://placehold.co/800x800/e2e8f0/888888?text=AI+生成效果');
      alert('生成完成！实际使用请替换为你的AI API接口');
    } catch (error) {
      console.error('生成失败', error);
      alert('生成失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClear = () => {
    setReferenceImage(null);
    setReferenceImageUrl('');
    setGeneratedImage('');
    setPrompt('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* 导航栏 */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-pink-600">图然AI</span>
              <span className="ml-2 text-sm text-gray-500">AI设计·智能商拍</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-pink-600">功能特色</a>
              <a href="#showcase" className="text-gray-600 hover:text-pink-600">效果展示</a>
              <a href="#pricing" className="text-gray-600 hover:text-pink-600">价格套餐</a>
              <a href="#contact" className="text-gray-600 hover:text-pink-600">联系我们</a>
            </div>
            <button className="bg-pink-600 text-white px-4 py-2 rounded-full hover:bg-pink-700 transition-colors">
              立即开始
            </button>
          </div>
        </div>
      </nav>

      {/* Hero 区域 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            用 <span className="text-pink-600">AI</span> 搞定<br/>
            服饰品牌设计与商拍
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            上传参考图片，描述你的设计需求，AI一键生成专业级服饰设计效果图和商拍大片
          </p>
          
          {/* 主要功能区 */}
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* 左侧：上传参考图 + 输入提示 */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-left">1. 上传参考图片</h3>
                  <div 
                    className={`border-2 border-dashed rounded-xl p-8 cursor-pointer transition-colors ${
                      referenceImageUrl ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-pink-400 bg-gray-50'
                    }`}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    {referenceImageUrl ? (
                      <div className="relative aspect-square max-w-[240px] mx-auto">
                        <Image
                          src={referenceImageUrl}
                          alt="参考图"
                          fill
                          className="object-contain rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="text-gray-400">
                        <div className="text-4xl mb-2">🖼️</div>
                        <p>点击上传参考图片</p>
                        <p className="text-sm mt-1">支持 JPG、PNG、WebP</p>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 text-left">2. 描述你的需求</h3>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="例如：夏季女士连衣裙，浅蓝色碎花，休闲风格，白底背景模特穿搭展示..."
                    className="w-full h-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none resize-none"
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !referenceImage || !prompt}
                    className={`flex-1 py-3 px-6 rounded-xl font-semibold text-white transition-all ${
                      isGenerating || !referenceImage || !prompt
                        ? 'bg-gray-300 cursor-not-allowed'
                        : 'bg-pink-600 hover:bg-pink-700 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {isGenerating ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12zm2 5.251a8 8 0 00-2-.464v-2.07a6.1 6.1 0 012 .464z"></path>
                        </svg>
                        AI 生成中...
                      </span>
                    ) : (
                      '🚀 一键生成'
                    )}
                  </button>
                  <button
                    onClick={handleClear}
                    className="px-6 py-3 border border-gray-300 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    清空
                  </button>
                </div>
              </div>

              {/* 右侧：生成结果 */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-3 text-left">3. 生成效果</h3>
                <div className="border-2 border-gray-200 rounded-xl bg-gray-50 aspect-square flex items-center justify-center min-h-[320px]">
                  {generatedImage ? (
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={generatedImage}
                        alt="生成效果"
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="text-gray-400 text-center">
                      <div className="text-5xl mb-2">✨</div>
                      <p>生成后的效果将显示在这里</p>
                    </div>
                  )}
                </div>
                {generatedImage && (
                  <div className="flex space-x-4">
                    <a
                      href={generatedImage}
                      download="ai-generated-design.png"
                      className="flex-1 py-3 px-6 border border-green-500 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors text-center"
                    >
                      💾 下载图片
                    </a>
                    <button
                      onClick={() => setGeneratedImage('')}
                      className="flex-1 py-3 px-6 border border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                    >
                      重新生成
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 功能特色 */}
      <section id="features" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">核心功能</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3">AI设计创作</h3>
              <p className="text-gray-600">根据参考图和文字描述，快速生成新的服饰设计效果图</p>
            </div>
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="text-xl font-semibold mb-3">智能商拍</h3>
              <p className="text-gray-600">AI模特试穿，一键生成专业级商品展示图，节省摄影成本</p>
            </div>
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3">快速出图</h3>
              <p className="text-gray-600">几分钟内得到高质量设计效果，比传统方式快10倍</p>
            </div>
          </div>
        </div>
      </section>

      {/* 效果展示 */}
      <section id="showcase" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">效果展示</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="w-full h-full bg-gradient-to-br from-pink-100 to-blue-100 flex items-center justify-center">
                  <span className="text-gray-500">示例效果图 {i}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 价格套餐 */}
      <section id="pricing" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">价格套餐</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="border rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-2">试用版</h3>
              <div className="text-3xl font-bold mb-6">¥0<span className="text-lg text-gray-500 font-normal">/起</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>5次免费生成</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>基础分辨率</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>可下载图片</span>
                </li>
              </ul>
              <button className="w-full py-3 border border-pink-600 text-pink-600 rounded-xl font-semibold hover:bg-pink-50 transition-colors">
                免费开始
              </button>
            </div>
            <div className="border-2 border-pink-600 rounded-2xl p-8 shadow-xl bg-pink-50/50 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-pink-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                最受欢迎
              </div>
              <h3 className="text-xl font-semibold mb-2">专业版</h3>
              <div className="text-3xl font-bold mb-6">¥99<span className="text-lg text-gray-500 font-normal">/月</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>500次生成/月</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>高清分辨率</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>商业用途授权</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>优先排队生成</span>
                </li>
              </ul>
              <button className="w-full py-3 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors">
                立即订阅
              </button>
            </div>
            <div className="border rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-2">企业版</h3>
              <div className="text-3xl font-bold mb-6">定制<span className="text-lg text-gray-500 font-normal"></span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>无限次生成</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>4K超清输出</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>专属API接口</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>专属客服</span>
                </li>
              </ul>
              <button className="w-full py-3 border border-pink-600 text-pink-600 rounded-xl font-semibold hover:bg-pink-50 transition-colors">
                联系我们
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer id="contact" className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">图然AI</h3>
              <p className="text-gray-400">用AI搞定服饰品牌设计与商拍</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">联系我们</h4>
              <p className="text-gray-400">商务合作：contact@turandai.com</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">关注我们</h4>
              <p className="text-gray-400">扫描二维码关注公众号</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>© 2026 图然AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
