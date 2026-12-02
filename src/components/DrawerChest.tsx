import React from 'react';
import { 
  Sparkles, Brain, Code, Cpu, Terminal, Film, Layers, BookOpen, Music,
  Plus, Settings, CheckCircle2, AlertCircle, Trash2, FolderOpen
} from 'lucide-react';
import type { Compartment, VideoItem } from '../types';
import { sound } from '../utils/sound';

interface DrawerChestProps {
  compartments: Compartment[];
  videos: VideoItem[];
  activeDrawerId: string;
  onSelectDrawer: (drawerId: string) => void;
  onOpenNewDrawerModal: () => void;
  onOpenEditDrawerModal: (drawer: Compartment) => void;
  onDeleteDrawer: (drawerId: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  Brain,
  Code,
  Cpu,
  Terminal,
  Film,
  Layers,
  BookOpen,
  Music,
};

export const DrawerChest: React.FC<DrawerChestProps> = ({
  compartments,
  videos,
  activeDrawerId,
  onSelectDrawer,
  onOpenNewDrawerModal,
  onOpenEditDrawerModal,
  onDeleteDrawer,
}) => {
  const getDrawerStats = (drawerId: string) => {
    const drawerVideos = videos.filter((v) => v.drawerId === drawerId);
    const pending = drawerVideos.filter((v) => v.status === 'pending').length;
    const completed = drawerVideos.filter((v) => v.status === 'completed').length;
    const highPriority = drawerVideos.filter((v) => v.status === 'pending' && v.priority === 'high').length;
    return { total: drawerVideos.length, pending, completed, highPriority };
  };

  const handleDrawerClick = (id: string) => {
    if (id !== activeDrawerId) {
      sound.playDrawerSlide();
      onSelectDrawer(id);
    }
  };

  return (
    <div className="w-full">
      {/* Cabinet Top Header Trim */}
      <div className="relative rounded-t-2xl bg-gradient-to-r from-[#211711] via-[#332218] to-[#211711] p-3 border-t-2 border-x-2 border-amber-900/40 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full brass-screw"></div>
          <span className="text-xs uppercase tracking-widest font-['Cinzel',serif] font-bold text-amber-200/90 flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-amber-400" />
            Executive Compartment Desk
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-amber-400/70 font-mono">
          <span>{compartments.length} Compartments Mounted</span>
          <div className="w-2.5 h-2.5 rounded-full brass-screw"></div>
        </div>
      </div>

      {/* Main Wood Drawer Cabinet Body */}
      <div className="wood-cabinet p-3 sm:p-5 border-x-2 border-b-2 border-amber-950/80 rounded-b-2xl space-y-3.5 shadow-2xl relative">
        {/* Visual Wood Inlay Accent Lines */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-amber-600/10 pointer-events-none"></div>

        {/* The Stack of Drawers */}
        <div className="space-y-3">
          {compartments.map((comp, index) => {
            const stats = getDrawerStats(comp.id);
            const isOpen = comp.id === activeDrawerId;
            const IconComponent = comp.icon && ICON_MAP[comp.icon] ? ICON_MAP[comp.icon] : Sparkles;

            return (
              <div
                key={comp.id}
                onClick={() => handleDrawerClick(comp.id)}
                className={`relative group cursor-pointer rounded-xl transition-all duration-300 select-none ${
                  isOpen
                    ? 'transform -translate-y-1 scale-[1.015] z-10'
                    : 'hover:scale-[1.008] hover:-translate-y-0.5'
                }`}
              >
                {/* 3D Drawer Box Recess when Open */}
                {isOpen && (
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-600/20 via-amber-400/20 to-amber-600/20 blur-sm -z-10 animate-pulse"></div>
                )}

                {/* Drawer Face Front */}
                <div
                  className={`relative p-3.5 sm:p-4 rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? 'bg-gradient-to-b from-[#3a271c] via-[#2d1e15] to-[#22160f] border-amber-500/70 shadow-[0_12px_24px_-4px_rgba(0,0,0,0.8),0_0_15px_rgba(217,119,6,0.3)] ring-1 ring-amber-400/30'
                      : 'bg-gradient-to-b from-[#2a1c14] via-[#20150f] to-[#18100b] border-amber-900/40 hover:border-amber-700/60 shadow-[0_6px_12px_rgba(0,0,0,0.6)]'
                  }`}
                >
                  {/* Wood Grain Highlight */}
                  <div className="absolute inset-0 rounded-xl bg-wood-grain pointer-events-none opacity-40"></div>

                  {/* Drawer Front Layout */}
                  <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* Left: Vintage Cardholder with Name of Compartment */}
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Drawer Index Tab */}
                      <span className="text-[10px] font-mono font-bold text-amber-500/60 shrink-0 w-5">
                        0{index + 1}
                      </span>

                      {/* Brass Nameplate Card Slot */}
                      <div className="relative flex-1 sm:flex-initial">
                        {/* Brass Bezel Frame */}
                        <div className="brass-plate px-3 py-1.5 rounded flex items-center gap-2 shadow-md">
                          {/* Left Brass Screw */}
                          <div className="w-1.5 h-1.5 rounded-full brass-screw shrink-0"></div>

                          {/* Paper Insert with Compartment Name */}
                          <div className="bg-[#fcf8ee] text-[#1f1912] px-2.5 py-0.5 rounded-[2px] shadow-inner flex items-center gap-2 min-w-[140px] sm:min-w-[200px]">
                            <IconComponent className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                            <span className="font-['Courier_Prime',monospace] font-bold text-xs uppercase tracking-wider truncate">
                              {comp.name}
                            </span>
                          </div>

                          {/* Right Brass Screw */}
                          <div className="w-1.5 h-1.5 rounded-full brass-screw shrink-0"></div>
                        </div>
                      </div>

                      {/* Open State Indicator / Tag */}
                      {isOpen && (
                        <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
                          Drawer Pulled Open
                        </span>
                      )}
                    </div>

                    {/* Center: Ergonomic Beveled Drawer Pull Handle */}
                    <div className="flex justify-center items-center py-1 sm:py-0">
                      <div
                        className={`w-28 sm:w-36 h-4 sm:h-5 rounded-md flex items-center justify-center transition-all ${
                          isOpen
                            ? 'bg-gradient-to-b from-[#e5c365] via-[#d4af37] to-[#8c6239] shadow-[0_4px_8px_rgba(0,0,0,0.8),inset_0_2px_2px_rgba(255,255,255,0.7)]'
                            : 'bg-gradient-to-b from-[#c49b2f] via-[#a87f1d] to-[#6d4e0e] shadow-[0_2px_4px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.4)] group-hover:brightness-110'
                        }`}
                      >
                        {/* Handle Grip Ribs */}
                        <div className="flex gap-1.5 opacity-60">
                          <span className="w-1 h-2 bg-amber-950/60 rounded-full"></span>
                          <span className="w-1 h-2 bg-amber-950/60 rounded-full"></span>
                          <span className="w-1 h-2 bg-amber-950/60 rounded-full"></span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Drawer Status, Pending Badge & Settings */}
                    <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                      {/* Priority Alert Badge */}
                      {stats.highPriority > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-950/70 text-rose-300 border border-rose-800/60">
                          <AlertCircle className="w-3 h-3 text-rose-400" />
                          {stats.highPriority} Urgent
                        </span>
                      )}

                      {/* Pending vs Completed Pill */}
                      {stats.pending > 0 ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-950/60 text-amber-200 border border-amber-800/50">
                          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                          {stats.pending} To Watch
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          All Done
                        </span>
                      )}

                      {/* Drawer Actions Menu (Edit / Delete) */}
                      <div className="flex items-center gap-1 ml-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onOpenEditDrawerModal(comp)}
                          className="p-1.5 rounded-lg text-stone-400 hover:text-amber-300 hover:bg-stone-800/80 transition-colors"
                          title="Configure Drawer"
                        >
                          <Settings className="w-3.5 h-3.5" />
                        </button>
                        {compartments.length > 1 && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete "${comp.name}" drawer? Videos filed in it will also be removed.`)) {
                                onDeleteDrawer(comp.id);
                              }
                            }}
                            className="p-1.5 rounded-lg text-stone-500 hover:text-rose-400 hover:bg-rose-950/30 transition-colors"
                            title="Remove Drawer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Drawer Slot: Add New Compartment Drawer */}
        <div className="pt-2">
          <button
            onClick={onOpenNewDrawerModal}
            className="w-full py-2.5 px-4 rounded-xl border border-dashed border-amber-800/50 hover:border-amber-500/80 bg-[#160f0b]/70 hover:bg-[#20150f] text-stone-400 hover:text-amber-200 transition-all flex items-center justify-center gap-2 group shadow-inner"
          >
            <div className="w-5 h-5 rounded-full bg-amber-600/20 group-hover:bg-amber-600/40 text-amber-400 flex items-center justify-center transition-colors">
              <Plus className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-['Courier_Prime',monospace] font-bold tracking-wider uppercase">
              + Install New Compartment Drawer (e.g. Claude, Next.js, LLMs)
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
