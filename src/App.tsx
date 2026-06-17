import React, { useState } from 'react';
import { Download, MonitorPlay, Code, FileCode2 } from 'lucide-react';

export default function App() {
  const [htmlCode, setHtmlCode] = useState<string>('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>صفحتي</title>\n  <style>\n    body { font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background-color: #f3f4f6; }\n    h1 { color: #2563eb; }\n  </style>\n</head>\n<body>\n  <h1>مرحباً بك في محرر HTML!</h1>\n</body>\n</html>');
  const [viewMode, setViewMode] = useState<'both' | 'preview' | 'code'>('both');

  const handleDownload = () => {
    if (!htmlCode) return;
    
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-webpage.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 rounded-lg p-2 text-white">
            <FileCode2 size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">محرر صفحات الويب</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex bg-neutral-100 p-1 rounded-lg border border-neutral-200">
            <button
              onClick={() => setViewMode('code')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'code' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              الرمز المحصي
            </button>
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'both' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              مقسّم
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'preview' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              معاينة
            </button>
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
          >
            <Download size={16} />
            تحميل HTML
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col sm:flex-row overflow-hidden">
        
        {/* Code Editor Area */}
        {(viewMode === 'code' || viewMode === 'both') && (
          <div className={`flex-1 flex flex-col border-r border-neutral-200 bg-[#1e1e1e] ${viewMode === 'code' ? 'w-full' : 'sm:w-1/2'}`}>
            <div className="px-4 py-2 bg-[#2d2d2d] flex items-center gap-2 border-b border-[#404040]">
              <Code size={14} className="text-blue-400" />
              <span className="text-xs font-medium text-neutral-300">index.html (تعديل يدوي)</span>
            </div>
            <textarea
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              className="flex-1 w-full resize-none bg-transparent text-neutral-300 p-4 font-mono text-sm focus:outline-none focus:ring-0 leading-relaxed dark-scroll"
              spellCheck={false}
            />
          </div>
        )}

        {/* Live Preview Area */}
        {(viewMode === 'preview' || viewMode === 'both') && (
          <div className={`flex-1 flex flex-col bg-white ${viewMode === 'preview' ? 'w-full' : 'sm:w-1/2'}`}>
            <div className="px-4 py-2 bg-neutral-100 flex items-center gap-2 border-b border-neutral-200">
              <MonitorPlay size={14} className="text-emerald-600" />
              <span className="text-xs font-medium text-neutral-600">المعاينة المباشرة</span>
            </div>
            <div className="flex-1 bg-white relative">
              <iframe
                srcDoc={htmlCode}
                title="Website Preview"
                className="w-full h-full border-none absolute inset-0"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
