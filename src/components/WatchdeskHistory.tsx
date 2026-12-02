import React, { useState, useMemo } from 'react';
import { 
  Play, RotateCcw, Search, MoreHorizontal, ExternalLink, 
  Trash2, Filter, FileText, CheckCircle2, Award
} from 'lucide-react';
import type { Compartment, VideoItem } from '../types';
import { getYouTubeWatchUrl } from '../utils/youtube';
import { sound } from '../utils/sound';

interface WatchdeskHistoryProps {
  videos: VideoItem[];
  compartments: Compartment[];
  onWatchVideo: (video: VideoItem) => void;
  onToggleStatus: (videoId: string) => void;
  onDeleteVideo: (videoId: string) => void;
  onNavigateToDrawer: (drawerId: string) => void;
  onClearAllCompleted: () => void;
}

export const WatchdeskHistory: React.FC<WatchdeskHistoryProps> = ({
  videos,
  compartments,
  onWatchVideo,
  onToggleStatus,
  onDeleteVideo,
  onNavigateToDrawer,
  onClearAllCompleted,
}) => {
  const [drawerFilter, setDrawerFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'recent' | 'oldest' | 'title'>('recent');
  const [menuOpenVideoId, setMenuOpenVideoId] = useState<string | null>(null);

  const compMap = useMemo(() => new Map(compartments.map((c) => [c.id, c])), [compartments]);

  // Completed videos only
  const completedVideos = useMemo(() => {
    return videos.filter((v) => v.status === 'completed');
  }, [videos]);

  // Filtered & Sorted
  const displayedVideos = useMemo(() => {
    return completedVideos
      .filter((video) => {
        if (drawerFilter !== 'all' && video.drawerId !== drawerFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = video.title.toLowerCase().includes(q);
          const matchSub = video.subtitle?.toLowerCase().includes(q) ?? false;
          const matchNotes = video.notes?.toLowerCase().includes(q) ?? false;
          const matchDrawer = compMap.get(video.drawerId)?.name.toLowerCase().includes(q) ?? false;
          if (!matchTitle && !matchSub && !matchNotes && !matchDrawer) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortOption === 'recent') {
          return (b.completedAt || b.addedAt) - (a.completedAt || a.addedAt);
        }
        if (sortOption === 'oldest') {
          return (a.completedAt || a.addedAt) - (b.completedAt || b.addedAt);
        }
        if (sortOption === 'title') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      });
  }, [completedVideos, drawerFilter, searchQuery, sortOption, compMap]);

  return (
    <div className="w-full space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-stone-400 dark:text-stone-500">
            COMPLETED ARCHIVE
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-[#FAF7F2] mt-1">
            Watch history
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1 max-w-xl">
            Review finished videos, revisit your study notes, or re-queue topics for a refresher.
          </p>
        </div>

        {/* Clear Completed Action */}
        {completedVideos.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Reset all completed videos back to Pending?')) {
                onClearAllCompleted();
              }
            }}
            className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#EDE8DE] dark:bg-[#282622] hover:bg-rose-100 dark:hover:bg-rose-950/40 text-stone-700 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset History to Pending</span>
          </button>
        )}
      </div>

      {/* Stats Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#EDE8DF] dark:border-[#332F2A] flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 dark:text-stone-500 font-medium">Completed</span>
            <p className="text-base font-bold text-stone-900 dark:text-[#FAF7F2]">
              {completedVideos.length} Videos
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#EDE8DF] dark:border-[#332F2A] flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 dark:text-stone-500 font-medium">Topics Covered</span>
            <p className="text-base font-bold text-stone-900 dark:text-[#FAF7F2]">
              {new Set(completedVideos.map((v) => v.drawerId)).size} Compartments
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#EDE8DF] dark:border-[#332F2A] flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 dark:text-stone-500 font-medium">Notes Taken</span>
            <p className="text-base font-bold text-stone-900 dark:text-[#FAF7F2]">
              {completedVideos.filter((v) => Boolean(v.notes?.trim())).length} With Notes
            </p>
          </div>
        </div>
      </div>

      {/* Control Bar: Filter, Sort & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {/* Drawer Filter */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] dark:bg-[#1E1D1B] px-2.5 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A] text-xs">
            <Filter className="w-3 h-3 text-stone-400" />
            <span className="text-[11px] font-semibold text-stone-500">Drawer:</span>
            <select
              value={drawerFilter}
              onChange={(e) => setDrawerFilter(e.target.value)}
              className="bg-transparent text-stone-800 dark:text-stone-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="all">All Drawers</option>
              {compartments.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  {comp.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Filter */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] dark:bg-[#1E1D1B] px-2.5 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A] text-xs">
            <span className="text-[11px] font-semibold text-stone-500">Sort:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as 'recent' | 'oldest' | 'title')}
              className="bg-transparent text-stone-800 dark:text-stone-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="recent">Recently Finished</option>
              <option value="oldest">Oldest Finished</option>
              <option value="title">Title (A - Z)</option>
            </select>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search watch history..."
            className="w-full sm:w-60 bg-white dark:bg-[#201E1C] text-stone-800 dark:text-stone-100 text-xs pl-8 pr-3 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A] focus:outline-none focus:border-stone-400 shadow-sm placeholder:text-stone-400"
          />
        </div>
      </div>

      {/* Inside Drawer Cabinet Enclosure */}
      <div className="watchdesk-cabinet rounded-[26px] p-4 sm:p-5 md:p-6 border-4 border-[#2A1B13] dark:border-[#1E130D] space-y-4">
        {/* Tray Header */}
        <div className="flex items-center justify-between text-xs text-stone-400 font-semibold px-1">
          <span className="tracking-wider uppercase text-[11px] text-stone-300">
            COMPLETED TRAY
          </span>
          <span className="text-stone-300 text-[11px]">
            {displayedVideos.length} completed items
          </span>
        </div>

        {/* List of completed videos */}
        {displayedVideos.length === 0 ? (
          <div className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-8 text-center space-y-2 border border-[#EDE8DF] dark:border-[#332F2A]">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {completedVideos.length === 0
                ? 'No videos completed yet. As you watch and check off videos, they will appear here.'
                : 'No finished videos match your search/filter.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {displayedVideos.map((video) => {
              const comp = compMap.get(video.drawerId);

              return (
                <div
                  key={video.id}
                  className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-3 sm:p-3.5 border border-[#EDE8DF] dark:border-[#332F2A] hover:border-[#DCD5C8] dark:hover:border-[#4A453D] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm group"
                >
                  {/* Left: Thumbnail & Video Info */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      onClick={() => onWatchVideo(video)}
                      className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl flex items-center justify-center shrink-0 cursor-pointer overflow-hidden shadow-sm bg-stone-300 dark:bg-stone-700"
                      title="Watch Again"
                    >
                      {video.thumbnailUrl && (
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-65"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      )}
                      <div className="relative z-10 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                        <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      {/* Drawer & Date Stamp */}
                      <div className="flex items-center gap-2 mb-0.5">
                        <button
                          onClick={() => onNavigateToDrawer(video.drawerId)}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full hover:underline truncate"
                          style={{
                            backgroundColor: `${comp?.accentColor || '#D97706'}20`,
                            color: comp?.accentColor || '#B45309',
                          }}
                        >
                          🗄️ {comp?.name || 'General'}
                        </button>
                        {video.duration && (
                          <span className="text-[11px] text-stone-400 dark:text-stone-500 font-mono">
                            {video.duration}
                          </span>
                        )}
                        {video.completedAt && (
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                            • Finished {new Date(video.completedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => onWatchVideo(video)}
                        className="font-bold text-sm sm:text-base text-stone-900 dark:text-[#FAF7F2] truncate cursor-pointer hover:text-amber-800 dark:hover:text-amber-400 transition-colors"
                      >
                        {video.title}
                      </h3>

                      {video.subtitle && (
                        <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">
                          {video.subtitle}
                        </p>
                      )}

                      {/* Study Notes Snippet if present */}
                      {video.notes && (
                        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300 bg-white/60 dark:bg-black/20 px-2 py-1 rounded-lg border border-[#EDE8DF] dark:border-[#2C2925] truncate">
                          <FileText className="w-3 h-3 text-amber-600 shrink-0" />
                          <span className="italic truncate font-mono text-[11px]">"{video.notes}"</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Actions: Re-queue / Watch Again & Menu */}
                  <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EFECE5] dark:border-[#282622]">
                    <button
                      onClick={() => {
                        sound.playClick();
                        onToggleStatus(video.id);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E0DACF] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300 transition-colors shadow-sm"
                      title="Move back to Pending to watch again"
                    >
                      <RotateCcw className="w-3 h-3 text-stone-500" />
                      <span>Watch again</span>
                    </button>

                    <div className="relative">
                      <button
                        onClick={() =>
                          setMenuOpenVideoId(menuOpenVideoId === video.id ? null : video.id)
                        }
                        className="p-1 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-[#282622] transition-colors"
                        title="Options"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>

                      {menuOpenVideoId === video.id && (
                        <div 
                          className="absolute right-0 top-full mt-1 w-44 rounded-xl bg-white dark:bg-[#23211F] border border-[#E5E0D5] dark:border-[#38342E] shadow-lg p-1 z-30 text-xs animate-fadeIn space-y-0.5 text-stone-700 dark:text-stone-200"
                          onClick={() => setMenuOpenVideoId(null)}
                        >
                          <a
                            href={getYouTubeWatchUrl(video.youtubeId)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#2D2A26]"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                            <span>Open on YouTube</span>
                          </a>

                          <button
                            onClick={() => onWatchVideo(video)}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#2D2A26] text-left"
                          >
                            <Play className="w-3.5 h-3.5 text-stone-400" />
                            <span>Watch in Cinema</span>
                          </button>

                          <div className="h-px bg-stone-100 dark:bg-stone-800 my-1"></div>

                          <button
                            onClick={() => {
                              if (window.confirm(`Delete "${video.title}" from history?`)) {
                                onDeleteVideo(video.id);
                              }
                            }}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-left"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div className="pt-2 text-center text-[11px] text-stone-400 dark:text-stone-500 font-medium tracking-wide">
          Completed videos are archived here · Click "Watch again" anytime to return them to your active queue
        </div>
      </div>
    </div>
  );
};
