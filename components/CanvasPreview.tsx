
import React, { useEffect, useRef, useState } from 'react';
import { BannerConfig } from '../types';

interface CanvasPreviewProps {
  config: BannerConfig;
}

const CanvasPreview: React.FC<CanvasPreviewProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (config.image) {
      const img = new Image();
      img.src = config.image;
      img.onload = () => {
        setImgElement(img);
      };
    } else {
      setImgElement(null);
    }
  }, [config.image]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const isLandscape = config.layout === 'landscape';
      canvas.width = isLandscape ? 1200 : 1080;
      canvas.height = isLandscape ? 675 : 1920;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (imgElement) {
        // 1. Vẽ Ảnh Nền
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = imgElement.width / imgElement.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
          drawHeight = canvas.height;
          drawWidth = imgElement.width * (canvas.height / imgElement.height);
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = canvas.width;
          drawHeight = imgElement.height * (canvas.width / imgElement.width);
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        }
        ctx.drawImage(imgElement, offsetX, offsetY, drawWidth, drawHeight);

        // 2. Vẽ dải băng đỏ
        const bannerH = canvas.height * (config.bannerHeight / 100);
        const bannerY = canvas.height - bannerH;

        const mainGradient = ctx.createLinearGradient(0, bannerY, 0, canvas.height);
        mainGradient.addColorStop(0, `rgba(139, 0, 0, ${config.bannerOpacity})`);
        mainGradient.addColorStop(0.3, `rgba(180, 0, 0, ${config.bannerOpacity})`);
        mainGradient.addColorStop(1, `rgba(100, 0, 0, ${config.bannerOpacity})`);
        
        ctx.fillStyle = mainGradient;
        ctx.fillRect(0, bannerY, canvas.width, bannerH);

        // 3. Vẽ Tab Nhãn Tổ Chức (Nhô lên từ dải đỏ)
        const subFontSize = isLandscape ? canvas.height * 0.045 : canvas.height * 0.025;
        ctx.font = `800 ${subFontSize}px 'Inter'`;
        
        const subText = config.subtitle.toUpperCase();
        const subMetrics = ctx.measureText(subText);
        
        const tabPaddingX = subFontSize * 1.5;
        const tabPaddingY = subFontSize * 0.5;
        const tabWidth = subMetrics.width + tabPaddingX * 2;
        const tabHeight = subFontSize + tabPaddingY * 2;
        const tabX = 0;
        const tabY = bannerY - (tabHeight * 0.4);

        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 30;
        ctx.shadowOffsetY = 10;

        const cornerRadius = isLandscape ? 50 : 30;
        ctx.beginPath();
        ctx.moveTo(tabX, tabY);
        ctx.lineTo(tabX + tabWidth - cornerRadius, tabY);
        ctx.quadraticCurveTo(tabX + tabWidth, tabY, tabX + tabWidth, tabY + cornerRadius);
        ctx.lineTo(tabX + tabWidth, tabY + tabHeight);
        ctx.lineTo(tabX, tabY + tabHeight);
        ctx.closePath();

        const tabGradient = ctx.createLinearGradient(tabX, tabY, tabX + tabWidth, tabY);
        tabGradient.addColorStop(0, '#7f1d1d');
        tabGradient.addColorStop(1, '#991b1b');
        ctx.fillStyle = tabGradient;
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(subText, tabX + tabPaddingX / 2, tabY + tabHeight / 2);

        // 4. Vẽ Tiêu Đề Chính
        const refDim = isLandscape ? canvas.width : canvas.height;
        const titleSize = (refDim * (config.fontSize / 1000));
        ctx.font = `900 ${titleSize}px 'Inter'`;
        
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 5;
        
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const contentY = bannerY + (bannerH * (config.textVerticalOffset / 100));
        const maxWidth = canvas.width * 0.85;
        wrapText(ctx, config.title.toUpperCase(), canvas.width / 2, contentY, maxWidth, titleSize * 1.2);

        // Reset highlight line
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.fillRect(0, bannerY, canvas.width, isLandscape ? 4 : 8);

      } else {
        ctx.fillStyle = '#f3f4f6';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = "32px Inter";
        ctx.fillStyle = "#9ca3af";
        ctx.textAlign = "center";
        ctx.fillText("Tải ảnh lên để bắt đầu", canvas.width / 2, canvas.height / 2);
      }
    };

    const wrapText = (context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
      const words = text.split(' ');
      let line = '';
      const lines = [];

      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = context.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          lines.push(line);
          line = words[n] + ' ';
        } else {
          line = testLine;
        }
      }
      lines.push(line);

      const totalHeight = lines.length * lineHeight;
      const startY = y - (totalHeight / 2) + (lineHeight / 2);

      for (let k = 0; k < lines.length; k++) {
        context.fillText(lines[k], x, startY + (k * lineHeight));
      }
    };

    render();
  }, [config, imgElement]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !config.image) return;
    const link = document.createElement('a');
    link.download = `EstatePress_${config.layout}_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="w-full bg-white p-2 md:p-4 rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className={`relative w-full overflow-auto rounded-xl bg-slate-900 flex justify-center items-center ${config.layout === 'portrait' ? 'h-[75vh]' : 'h-auto'}`}>
          <canvas ref={canvasRef} className="block max-w-full max-h-full object-contain shadow-2xl transition-all duration-300" />
        </div>
      </div>
      <button
        onClick={handleDownload}
        disabled={!config.image}
        className="flex items-center gap-3 bg-red-600 text-white px-12 py-5 rounded-full font-extrabold shadow-xl hover:scale-105 active:scale-95 transition-all text-lg uppercase tracking-widest"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
        TẢI BANNER TRUYỀN THỐNG
      </button>
    </div>
  );
};

export default CanvasPreview;
