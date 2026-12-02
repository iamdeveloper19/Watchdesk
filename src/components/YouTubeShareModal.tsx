import React, { useState } from 'react';
import { X, Bookmark, Copy, Check, MousePointer, Globe } from 'lucide-react';

interface YouTubeShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const YouTubeShareModal: React.FC<YouTubeShareModalProps> = ({ isOpen, onClose }) => {
  const [copiedScript, setCopiedScript] = useState(false);

  if (!isOpen) return null;

  // The bookmarklet code that captures current YouTube video URL & title and forwards to Watchdesk
  const bookmarkletCode = `javascript:(function(){var u=window.location.href;var t=document.title.replace(' - YouTube','');var target='http://localhost:5173/?url='+encodeURIComponent(u)+'&title='+encodeURIComponent(t);window.open(target,'_blank');})();`;

  const handleCopy = () => {
    navigator.clipboard.writeText(bookmarkletCode);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-xl max-h-[92vh] flex flex-col rounded-3xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#E5E0D5] dark:border-[#38342E] shadow-2xl overflow-hidden text-[#1E1B18] dark:text-[#EAE5DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EDE8DE] dark:border-[#332F2A] bg-[#F2ECE1] dark:bg-[#262421]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900 dark:text-[#FAF7F2]">
                1-Click Save from YouTube
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Directly file any video into your drawers while browsing YouTube
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Method 1: The 1-Click Bookmarklet Button (Draggable) */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#252320] border border-[#EDE8DE] dark:border-[#38342E] space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-900 dark:text-[#FAF7F2]">
              <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-900 flex items-center justify-center text-[11px] font-bold">1</span>
              <span>The 1-Click Bookmark Button (Fastest & Zero Install)</span>
            </div>

            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              Drag this button directly to your browser's <strong>Bookmarks Bar</strong> (press <kbd className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 border text-[11px] font-mono">Ctrl + Shift + B</kbd> if your bookmarks bar is hidden):
            </p>

            {/* Draggable Button */}
            <div className="p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border-2 border-dashed border-amber-400/80 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MousePointer className="w-4 h-4 text-amber-600 animate-bounce" />
                <span className="text-xs text-stone-500 dark:text-stone-400">Drag this button ➔</span>
              </div>

              {/* The actual draggable link */}
              <a
                href={bookmarkletCode}
                onClick={(e) => {
                  e.preventDefault();
                  alert("Drag this button to your browser's bookmarks bar! Then, whenever you are on any YouTube video, click it to file directly into Watchdesk.");
                }}
                className="cursor-grab active:cursor-grabbing inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18] text-xs font-bold shadow-md hover:scale-105 transition-all select-none"
                title="Drag to bookmarks bar"
              >
                <span>🗄️ Save to Watchdesk</span>
              </a>

              <button
                onClick={handleCopy}
                className="text-xs flex items-center gap-1 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                title="Copy bookmarklet code"
              >
                {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedScript ? 'Copied code!' : 'Copy script'}</span>
              </button>
            </div>

            <div className="text-[11px] text-stone-400 leading-relaxed">
              👉 <strong>How to use:</strong> While watching any video on YouTube, simply click <strong>"🗄️ Save to Watchdesk"</strong> in your bookmarks. Watchdesk will instantly open with the video title, thumbnail, and drawer selector ready!
            </div>
          </div>

          {/* Method 2: Browser Extension (Included in your project) */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#252320] border border-[#EDE8DE] dark:border-[#38342E] space-y-2.5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-900 dark:text-[#FAF7F2]">
              <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[11px] font-bold">2</span>
              <Globe className="w-4 h-4 text-blue-500" />
              <span>Chrome / Edge Extension (Optional)</span>
            </div>

            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              A pre-configured browser extension is included in your project folder under <code>extension/</code>.
            </p>

            <ol className="text-xs text-stone-600 dark:text-stone-300 space-y-1 list-decimal list-inside leading-relaxed pl-1">
              <li>Open <strong>chrome://extensions</strong> in your browser.</li>
              <li>Toggle <strong>Developer mode</strong> ON in the top right.</li>
              <li>Click <strong>"Load unpacked"</strong> and select the <code>extension</code> folder in this project.</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#EDE8DE] dark:border-[#332F2A] flex justify-end bg-[#FAF7F2] dark:bg-[#1E1D1B]">
          <button
            onClick={onClose}
            className="px-5 py-1.5 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18] hover:bg-stone-800 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
