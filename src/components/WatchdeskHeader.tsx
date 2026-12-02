import React from 'react';
import { Search, Plus, X, RotateCcw } from 'lucide-react';

interface WatchdeskHeaderProps {
  totalDrawers: number;
  filteredDrawersCount: number;
  totalVideos: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenNewDrawerModal: () => void;
  activeCollection: string | null;
  onClearFilter: () => void;
  onRestoreDefaults: () => void;
}

export const WatchdeskHeader: React.FC<WatchdeskHeaderProps> = ({
  totalDrawers,
  filteredDrawersCount,
  totalVideos,
  searchQuery,
  onSearchChange,
  onOpenNewDrawerModal,
  activeCollection,
  onClearFilter,
  onRestoreDefaults,
}) => {
  const isFiltered = Boolean(activeCollection || searchQuery.trim());

  return (
    <div className="w-full space-y-5">
      {/* Top Banner / Hero */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-stone-400 dark:text-stone-500">
          YOUR PERSONAL VIDEO LIBRARY
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#FAF7F2]">
          A place for everything.
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl">
          Organize the videos worth your time. Open a drawer and pick up where you left off.
        </p>
      </div>

      {/* Search & "+ New Drawer" Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3.5 top-3 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search drawers or saved videos..."
            className="w-full bg-white dark:bg-[#1E1D1B] text-stone-800 dark:text-stone-100 text-xs pl-9 pr-3.5 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A] focus:outline-none focus:border-stone-400 shadow-sm placeholder:text-stone-400"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 text-xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Quick Restore sample drawers if fewer than 4 drawers */}
          {totalDrawers < 4 && (
            <button
              onClick={onRestoreDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300 transition-colors shadow-sm"
              title="Restore original 8 sample drawers (Claude, ChatGPT, etc.)"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>Restore 8 Sample Drawers</span>
            </button>
          )}

          {/* "+ New Drawer" Dark/Light Pill Button */}
          <button
            onClick={onOpenNewDrawerModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] hover:bg-stone-800 dark:hover:bg-stone-200 text-[#FAF7F2] dark:text-[#1E1B18] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New drawer</span>
          </button>
        </div>
      </div>

      {/* Section Title Row: "My drawers" */}
      <div className="flex items-center justify-between pt-1 border-t border-[#EFECE5] dark:border-[#262421]">
        <div className="flex items-center gap-2.5">
          <div>
            <h2 className="text-base font-bold text-stone-900 dark:text-[#FAF7F2]">
              My drawers
            </h2>
            <p className="text-xs text-stone-400 dark:text-stone-500">
              {filteredDrawersCount} {filteredDrawersCount === 1 ? 'compartment' : 'compartments'} visible • {totalVideos} saved videos
            </p>
          </div>

          {/* Active Filter Pill with Clear Button */}
          {activeCollection && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
              <span>Collection: <strong>{activeCollection}</strong></span>
              <button
                onClick={onClearFilter}
                className="hover:text-stone-900 dark:hover:text-white"
                title="Clear collection filter"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* Right "All drawers" Clickable Button */}
        <button
          onClick={onClearFilter}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition-all shadow-sm ${
            !isFiltered
              ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#1E1B18]'
              : 'bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300'
          }`}
          title="Show all compartments across all collections"
        >
          All drawers {!isFiltered && `(${totalDrawers})`}
        </button>
      </div>
    </div>
  );
};
