import React from 'react';
import { 
  FolderClosed, PlaySquare, Clock, Plus, 
  Sun, Moon, Edit2, Trash2, Bookmark
} from 'lucide-react';
import type { NavView, Collection, ThemeMode } from '../types';
import { sound } from '../utils/sound';

interface WatchdeskSidebarProps {
  currentView: NavView;
  onNavigate: (view: NavView) => void;
  collections: Collection[];
  selectedCollection: string | null;
  onSelectCollection: (collection: string | null) => void;
  onOpenAddCollection: () => void;
  onOpenEditCollection: (collection: Collection) => void;
  onDeleteCollection: (collectionId: string) => void;
  onOpenShareModal: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const WatchdeskSidebar: React.FC<WatchdeskSidebarProps> = ({
  currentView,
  onNavigate,
  collections,
  selectedCollection,
  onSelectCollection,
  onOpenAddCollection,
  onOpenEditCollection,
  onDeleteCollection,
  onOpenShareModal,
  theme,
  onToggleTheme,
}) => {
  return (
    <aside className="w-64 shrink-0 p-5 flex flex-col justify-between select-none bg-[#F7F5F0] dark:bg-[#161514] border-r border-[#EFECE5] dark:border-[#262421] transition-colors duration-200">
      <div className="space-y-7">
        {/* Logo & Header */}
        <div className="flex items-center justify-between">
          <div 
            onClick={() => {
              onNavigate('my-drawers');
              onSelectCollection(null);
            }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            {/* Logo Icon (waffle / drawer icon) */}
            <div className="w-6 h-6 rounded-md bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#F7F5F0] dark:text-[#1E1B18] flex items-center justify-center shadow-sm">
              <div className="grid grid-cols-2 gap-0.5 p-1">
                <span className="w-1 h-1 bg-[#F7F5F0] dark:bg-[#1E1B18] rounded-sm"></span>
                <span className="w-1 h-1 bg-[#F7F5F0] dark:bg-[#1E1B18] rounded-sm"></span>
                <span className="w-1 h-1 bg-[#F7F5F0] dark:bg-[#1E1B18] rounded-sm"></span>
                <span className="w-1 h-1 bg-[#F7F5F0] dark:bg-[#1E1B18] rounded-sm"></span>
              </div>
            </div>
            <span className="font-bold text-lg tracking-tight text-[#1E1B18] dark:text-[#FAF7F2]">
              watchdesk
            </span>
          </div>

          {/* Theme Toggle Icon in Header */}
          <button
            onClick={() => {
              sound.playClick();
              onToggleTheme();
            }}
            className="p-1.5 rounded-xl text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-[#EFECE5] dark:hover:bg-[#252320] transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-stone-600" />
            )}
          </button>
        </div>

        {/* YOUR SPACE Section */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-semibold tracking-wider text-stone-400 dark:text-stone-500 uppercase px-3">
            YOUR SPACE
          </span>

          <nav className="space-y-0.5 pt-1">
            <button
              onClick={() => {
                onNavigate('my-drawers');
                onSelectCollection(null);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentView === 'my-drawers' && !selectedCollection
                  ? 'bg-[#EAE5DB] dark:bg-[#292622] text-[#1E1B18] dark:text-[#FAF7F2] shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-[#EFECE5] dark:hover:bg-[#201E1C]'
              }`}
            >
              <FolderClosed className="w-4 h-4 text-stone-500 dark:text-stone-400" />
              <span>My drawers</span>
            </button>

            <button
              onClick={() => {
                onNavigate('all-videos');
                onSelectCollection(null);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentView === 'all-videos'
                  ? 'bg-[#EAE5DB] dark:bg-[#292622] text-[#1E1B18] dark:text-[#FAF7F2] shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-[#EFECE5] dark:hover:bg-[#201E1C]'
              }`}
            >
              <PlaySquare className="w-4 h-4 text-stone-500 dark:text-stone-400" />
              <span>All videos</span>
            </button>

            <button
              onClick={() => {
                onNavigate('watch-history');
                onSelectCollection(null);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentView === 'watch-history'
                  ? 'bg-[#EAE5DB] dark:bg-[#292622] text-[#1E1B18] dark:text-[#FAF7F2] shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-[#EFECE5] dark:hover:bg-[#201E1C]'
              }`}
            >
              <Clock className="w-4 h-4 text-stone-500 dark:text-stone-400" />
              <span>Watch history</span>
            </button>

            {/* 1-Click YouTube Share Helper Button */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenShareModal();
              }}
              className="w-full mt-2 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/50 border border-dashed border-amber-300 dark:border-amber-800 transition-all shadow-sm"
              title="Add 1-Click Save button to your browser"
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-600" />
              <span>1-Click YT Button</span>
            </button>
          </nav>
        </div>

        {/* COLLECTIONS Section */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3">
            <span className="text-[10px] font-semibold tracking-wider text-stone-400 dark:text-stone-500 uppercase">
              COLLECTIONS
            </span>
            <button
              onClick={() => {
                sound.playClick();
                onOpenAddCollection();
              }}
              className="p-1 rounded-md text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-[#252320] transition-colors"
              title="Add New Collection"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-0.5 pt-1">
            {collections.map((col) => {
              const isActive = selectedCollection === col.name;
              return (
                <div
                  key={col.id}
                  className={`group w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? 'bg-[#EAE5DB] dark:bg-[#292622] text-[#1E1B18] dark:text-[#FAF7F2] font-semibold shadow-sm'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-[#EFECE5] dark:hover:bg-[#201E1C]'
                  }`}
                >
                  <button
                    onClick={() => {
                      onNavigate('my-drawers');
                      onSelectCollection(isActive ? null : col.name);
                    }}
                    className="flex items-center gap-2.5 flex-1 min-w-0 text-left py-0.5 truncate"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: col.color }}
                    />
                    <span className="truncate">{col.name}</span>
                  </button>

                  {/* Actions on Hover: Rename & Delete */}
                  <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenEditCollection(col);
                      }}
                      className="p-1 rounded text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                      title="Rename collection"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    {collections.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`Delete collection "${col.name}"?`)) {
                            onDeleteCollection(col.id);
                          }
                        }}
                        className="p-1 rounded text-stone-400 hover:text-rose-600 dark:hover:text-rose-400"
                        title="Delete collection"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom User / Workspace Section with Theme Switcher */}
      <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#262421]">
        <div className="flex items-center justify-between px-2 py-1.5 text-xs text-stone-700 dark:text-stone-300">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#E0DACE] dark:bg-[#2F2C27] text-[#4A443A] dark:text-[#D5CEC2] flex items-center justify-center font-bold text-[10px]">
              S
            </div>
            <span className="font-semibold text-stone-800 dark:text-stone-200">My workspace</span>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onToggleTheme();
            }}
            className="text-[11px] font-medium text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 px-2 py-0.5 rounded-lg border border-[#E0DACE] dark:border-[#2D2A26]"
          >
            {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>
    </aside>
  );
};
