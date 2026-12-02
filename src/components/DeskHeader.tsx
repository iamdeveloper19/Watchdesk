import React, { useState } from 'react';
import { 
  Plus, Volume2, VolumeX, Sun, Moon, Lamp, 
  Download, Upload, RotateCcw, FolderPlus, Search, CheckCircle2, Clock
} from 'lucide-react';
import type { VideoItem } from '../types';
import { sound } from '../utils/sound';
import { YoutubeIcon } from './YoutubeIcon';

export type DeskLampMode = 'amber' | 'daylight' | 'noir';

interface DeskHeaderProps {
  videos: VideoItem[];
  onOpenVideoModal: () => void;
  onOpenDrawerModal: () => void;
  lampMode: DeskLampMode;
  onToggleLampMode: (mode: DeskLampMode) => void;
  onExportData: () => void;
  onImportData: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetData: () => void;
  globalSearch: string;
  onGlobalSearchChange: (query: string) => void;
}

export const DeskHeader: React.FC<DeskHeaderProps> = ({
  videos,
  onOpenVideoModal,
  onOpenDrawerModal,
  lampMode,
  onToggleLampMode,
  onExportData,
  onImportData,
  onResetData,
  globalSearch,
  onGlobalSearchChange,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(sound.enabled);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  const totalVideos = videos.length;
  const pendingVideos = videos.filter((v) => v.status === 'pending').length;
  const completedVideos = totalVideos - pendingVideos;

  const toggleSound = () => {
    sound.enabled = !sound.enabled;
    setSoundEnabled(sound.enabled);
    if (sound.enabled) {
      sound.playClick();
    }
  };

  return (
    <header className="relative z-20 border-b border-amber-950/70 bg-[#17120e]/95 backdrop-blur-md px-4 sm:px-8 py-3.5 text-[#e8e2d8]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brand & Title */}
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="brass-plate w-10 h-10 rounded-xl flex items-center justify-center shadow-md">
              <YoutubeIcon className="w-5 h-5 text-red-700" />
            </div>
            <div className="w-1.5 h-1.5 rounded-full brass-screw absolute -top-0.5 -right-0.5"></div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#faf7f2] font-['Cinzel',serif]">
                DESKTUBE
              </h1>
              <span className="text-[10px] font-['Courier_Prime',monospace] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-widest">
                Priority Cabinets
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Desk drawer compartments for your must-watch YouTube priorities
            </p>
          </div>
        </div>

        {/* Global Search across all drawers */}
        <div className="relative flex-1 max-w-xs md:mx-4">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-500" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            placeholder="Search across all drawers..."
            className="w-full bg-[#110d0a] text-stone-200 pl-9 pr-3 py-1.5 rounded-xl border border-amber-950 focus:outline-none focus:border-amber-500 text-xs placeholder:text-stone-600 font-sans"
          />
          {globalSearch && (
            <button
              onClick={() => onGlobalSearchChange('')}
              className="absolute right-2.5 top-2 text-stone-500 hover:text-stone-300 text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Global Watch Metrics & Ambient Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Quick Metrics */}
          <div className="hidden lg:flex items-center gap-3 px-3 py-1.5 rounded-xl bg-[#120e0b] border border-amber-950 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
              <Clock className="w-3.5 h-3.5" /> {pendingVideos} Pending
            </span>
            <span className="text-stone-600">|</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> {completedVideos} Watched
            </span>
          </div>

          {/* Lamp Ambience Toggle */}
          <div className="flex items-center rounded-xl bg-[#120e0b] border border-amber-950 p-1">
            <button
              onClick={() => {
                sound.playClick();
                onToggleLampMode('amber');
              }}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                lampMode === 'amber'
                  ? 'bg-amber-600/30 text-amber-300 shadow-sm'
                  : 'text-stone-500 hover:text-stone-300'
              }`}
              title="Warm Brass Desk Lamp"
            >
              <Lamp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onToggleLampMode('daylight');
              }}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                lampMode === 'daylight'
                  ? 'bg-blue-600/30 text-blue-300 shadow-sm'
                  : 'text-stone-500 hover:text-stone-300'
              }`}
              title="Daylight Studio"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onToggleLampMode('noir');
              }}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                lampMode === 'noir'
                  ? 'bg-purple-600/30 text-purple-300 shadow-sm'
                  : 'text-stone-500 hover:text-stone-300'
              }`}
              title="Midnight Noir"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-xl border border-amber-950 text-xs transition-colors ${
              soundEnabled
                ? 'bg-[#120e0b] text-amber-400 hover:text-amber-300'
                : 'bg-[#120e0b] text-stone-600 hover:text-stone-400'
            }`}
            title={soundEnabled ? 'Mechanical Audio FX: ON' : 'Mechanical Audio FX: OFF'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* "+ New Drawer" Button */}
          <button
            onClick={onOpenDrawerModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#211812] hover:bg-[#2b2019] text-stone-300 hover:text-amber-200 border border-amber-900/50 transition-all"
            title="Create new compartment"
          >
            <FolderPlus className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">New Drawer</span>
          </button>

          {/* "+ File Video" Primary Action */}
          <button
            onClick={onOpenVideoModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-amber-50 shadow-md shadow-amber-950/40 border border-amber-500/50 transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>File Video</span>
          </button>

          {/* Backup / Options Menu */}
          <div className="relative">
            <button
              onClick={() => setShowSettingsMenu(!showSettingsMenu)}
              className="p-2 rounded-xl bg-[#120e0b] border border-amber-950 text-stone-400 hover:text-stone-200 text-xs transition-colors"
              title="Desk options & backup"
            >
              ⚙️
            </button>

            {showSettingsMenu && (
              <div 
                className="absolute right-0 mt-2 w-56 rounded-xl bg-[#201813] border border-amber-800/80 shadow-2xl p-1.5 z-40 text-xs animate-fadeIn space-y-1"
                onClick={() => setShowSettingsMenu(false)}
              >
                <button
                  onClick={onExportData}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-stone-800 text-stone-200 hover:text-amber-200 text-left"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Export JSON Backup</span>
                </button>

                <label className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-stone-800 text-stone-200 hover:text-amber-200 cursor-pointer text-left">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Restore from JSON</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={onImportData}
                    className="hidden"
                  />
                </label>

                <div className="h-px bg-amber-950/80 my-1"></div>

                <button
                  onClick={() => {
                    if (window.confirm('Reset all drawers and videos back to default sample state (including Claude, System Design, Frontend)?')) {
                      onResetData();
                    }
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-rose-950/40 text-stone-400 hover:text-rose-300 text-left"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
                  <span>Reset Sample Drawers</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
