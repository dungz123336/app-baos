
import React, { useState } from 'react';
import Header from './components/Header';
import CanvasPreview from './components/CanvasPreview';
import { BannerConfig } from './types';
import { generateHeadlines } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<BannerConfig>({
    title: 'BẮC NINH MỞ BÁN LOẠT DỰ ÁN NHÀ Ở XÃ HỘI GIÁ TỪ 10 TRIỆU/M2',
    subtitle: 'BẤT ĐỘNG SẢN',
    image: null,
    bannerOpacity: 0.95,
    fontSize: 55,
    bannerHeight: 45,
    textVerticalOffset: 65,
    layout: 'landscape'
  });

  const [aiTopic, setAiTopic] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [suggestedHeadlines, setSuggestedHeadlines] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setConfig(prev => ({ ...prev, image: event.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiGenerate = async () => {
    if (!aiTopic.trim()) return;
    setAiLoading(true);
    const headlines = await generateHeadlines(aiTopic);
    setSuggestedHeadlines(headlines);
    setAiLoading(false);
  };

  const selectHeadline = (h: string) => {
    setConfig(prev => ({ ...prev, title: h }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Controls */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-5">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-red-200">1</span>
              Nội Dung & Khung Hình
            </h2>
            
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Chọn Tỷ Lệ</label>
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl">
                  <button
                    onClick={() => setConfig(prev => ({ ...prev, layout: 'landscape' }))}
                    className={`py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center transition-all ${config.layout === 'landscape' ? 'bg-white text-red-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Ngang (16:9)
                  </button>
                  <button
                    onClick={() => setConfig(prev => ({ ...prev, layout: 'portrait' }))}
                    className={`py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center transition-all ${config.layout === 'portrait' ? 'bg-white text-red-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Dọc (9:16)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Ảnh Nền Dự Án</label>
                <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-6 hover:border-red-400 hover:bg-red-50 transition-all group cursor-pointer text-center bg-slate-50/50">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold text-slate-700">{config.image ? '✅ Đã tải ảnh lên' : '📁 Tải ảnh nền'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Nhãn Thương Hiệu (Tab)</label>
                  <input
                    type="text"
                    value={config.subtitle}
                    onChange={(e) => setConfig(prev => ({ ...prev, subtitle: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-red-500/10 focus:border-red-500 focus:outline-none font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Nội Dung Tiêu Đề</label>
                  <textarea
                    value={config.title}
                    rows={3}
                    onChange={(e) => setConfig(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-red-500/10 focus:border-red-500 focus:outline-none font-black text-lg text-slate-900 leading-tight"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 bg-purple-600 text-white rounded-xl flex items-center justify-center">2</span>
              AI Headline
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold focus:outline-none focus:border-purple-500"
                placeholder="Chủ đề tin tức..."
              />
              <button onClick={handleAiGenerate} disabled={aiLoading} className="bg-purple-600 text-white px-5 py-3 rounded-2xl font-bold shadow-lg shadow-purple-200">
                {aiLoading ? '...' : 'Gợi Ý'}
              </button>
            </div>
            {suggestedHeadlines.length > 0 && (
              <div className="mt-4 space-y-2">
                {suggestedHeadlines.map((h, i) => (
                  <button key={i} onClick={() => selectHeadline(h)} className="w-full text-left p-3 text-xs bg-purple-50 hover:bg-purple-100 border border-purple-100 rounded-2xl text-purple-900 font-bold transition-all">
                    {h}
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-5">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center">3</span>
              Tinh Chỉnh
            </h2>
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-600 uppercase">Cỡ Chữ</label><span className="text-xs font-black text-blue-600">{config.fontSize}px</span></div>
                <input type="range" min="10" max="200" value={config.fontSize} onChange={(e) => setConfig(prev => ({ ...prev, fontSize: parseInt(e.target.value) }))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-600 uppercase">Vị Trí Chữ Dọc</label><span className="text-xs font-black text-blue-600">{config.textVerticalOffset}%</span></div>
                <input type="range" min="0" max="100" value={config.textVerticalOffset} onChange={(e) => setConfig(prev => ({ ...prev, textVerticalOffset: parseInt(e.target.value) }))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-600 uppercase">Độ Cao Dải Đỏ</label><span className="text-xs font-black text-blue-600">{config.bannerHeight}%</span></div>
                <input type="range" min="10" max="90" value={config.bannerHeight} onChange={(e) => setConfig(prev => ({ ...prev, bannerHeight: parseInt(e.target.value) }))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>
            </div>
          </section>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="sticky top-24">
             <div className="flex items-center justify-between mb-4 bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-slate-200">
               <div className="flex items-center gap-3">
                 <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-200"></div>
                 <h3 className="font-black text-slate-700 uppercase tracking-tighter text-sm">
                   Preview: {config.layout === 'landscape' ? 'Ngang (16:9)' : 'Dọc (TikTok/Reels)'}
                 </h3>
               </div>
             </div>
             
             <CanvasPreview config={config} />
             
             <div className="mt-8 p-6 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl text-slate-300 text-sm">
               <h4 className="font-black text-white mb-2 text-lg flex items-center gap-2">
                 <span className="text-red-500">★</span> Thiết kế truyền thống
               </h4>
               <p>Sử dụng dải băng đỏ rực rỡ và nhãn thương hiệu bo góc để tạo phong cách tin tức chuyên nghiệp, tin cậy.</p>
             </div>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-500 py-12 text-center text-sm mt-12">
        <div className="container mx-auto px-4">
          <p className="font-black text-slate-400 uppercase tracking-widest text-base mb-2">EstatePress Engine</p>
          <p className="font-medium opacity-60">Dành riêng cho chuyên viên kinh doanh bất động sản</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
