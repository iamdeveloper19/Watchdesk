import React, { useState, useMemo } from 'react';
import { 
  Play, Plus, Search, MoreHorizontal, ExternalLink, 
  Edit2, Trash2, MoveRight, Filter, Clock, CheckCheck
} from 'lucide-react';
import type { Compartment, VideoItem, StatusFilter, PriorityFilter, SortOption } from '../types';
import { getYouTubeWatchUrl } from '../utils/youtube';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface WatchdeskAllVideosProps {
  videos: VideoItem[];
  compartments: Compartment[];
  onWatchVideo: (video: VideoItem) => void;
  onToggleStatus: (videoId: string) => void;
  onEditVideo: (video: VideoItem) => void;
  onDeleteVideo: (videoId: string) => void;
  onMoveVideo: (videoId: string, targetDrawerId: string) => void;
  onNavigateToDrawer: (drawerId: string) => void;
  onOpenSaveVideoModal: () => void;
}

const PLAY_BOX_COLORS = [
  '#94A3B8', // Slate
  '#A8A29E', // Stone
  '#8B9B90', // Sage
  '#A39E93', // Warm sand
  '#8E94A5', // Dusty blue
  '#A58D85', // Dusty clay
];

export const WatchdeskAllVideos: React.FC<WatchdeskAllVideosProps> = ({
  videos,
  compartments,
  onWatchVideo,
  onToggleStatus,
  onEditVideo,
  onDeleteVideo,
  onMoveVideo,
  onNavigateToDrawer,
  onOpenSaveVideoModal,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [drawerFilter, setDrawerFilter] = useState<string>('all');
  const [sortOption, setSortOption] = useState<SortOption>('priority-desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpenVideoId, setMenuOpenVideoId] = useState<string | null>(null);
  const [movingVideoId, setMovingVideoId] = useState<string | null>(null);

  const compMap = useMemo(() => new Map(compartments.map((c) => [c.id, c])), [compartments]);

  const totalCount = videos.length;
  const pendingCount = videos.filter((v) => v.status === 'pending').length;
  const completedCount = totalCount - pendingCount;

  // Filter & Sort
  const displayedVideos = useMemo(() => {
    return videos
      .filter((video) => {
        // Status
        if (statusFilter !== 'all' && video.status !== statusFilter) return false;
        // Priority
        if (priorityFilter !== 'all' && video.priority !== priorityFilter) return false;
        // Drawer
        if (drawerFilter !== 'all' && video.drawerId !== drawerFilter) return false;
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = video.title.toLowerCase().includes(q);
          const matchSub = video.subtitle?.toLowerCase().includes(q) ?? false;
          const matchChannel = video.channelTitle?.toLowerCase().includes(q) ?? false;
          const matchNotes = video.notes?.toLowerCase().includes(q) ?? false;
          const matchDrawer = compMap.get(video.drawerId)?.name.toLowerCase().includes(q) ?? false;
          if (!matchTitle && !matchSub && !matchChannel && !matchNotes && !matchDrawer) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortOption === 'priority-desc') {
          const weight = { high: 3, medium: 2, low: 1 };
          if (weight[b.priority] !== weight[a.priority]) {
            return weight[b.priority] - weight[a.priority];
          }
          return b.addedAt - a.addedAt;
        }
        if (sortOption === 'newest') return b.addedAt - a.addedAt;
        if (sortOption === 'oldest') return a.addedAt - b.addedAt;
        if (sortOption === 'title') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [videos, statusFilter, priorityFilter, drawerFilter, sortOption, searchQuery, compMap]);

  const handleToggle = (videoId: string, currentStatus: string) => {
    if (currentStatus === 'pending') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D97706', '#10B981', '#3B82F6'],
      });
      sound.playChime();
    } else {
      sound.playClick();
    }
    onToggleStatus(videoId);
  };

  return (
    <div className="w-full space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-stone-400 dark:text-stone-500">
            COMPLETE CATALOG
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-[#FAF7F2] mt-1">
            All saved videos
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1 max-w-xl">
            Browse, filter, and organize your entire learning queue across all compartments.
          </p>
        </div>

        {/* "+ Save video" Primary Action */}
        <button
          onClick={onOpenSaveVideoModal}
          className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] hover:bg-stone-800 dark:hover:bg-stone-200 text-[#FAF7F2] dark:text-[#1E1B18] transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Save video</span>
        </button>
      </div>

      {/* Control Bar: Filters, Drawers, Priority, Sorting & Search */}
      <div className="space-y-3">
        {/* Row 1: Status Filters + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setStatusFilter('all');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                statusFilter === 'all'
                  ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#1E1B18] shadow-sm'
                  : 'bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300'
              }`}
            >
              All videos ({totalCount})
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setStatusFilter('pending');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                statusFilter === 'pending'
                  ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#1E1B18] shadow-sm'
                  : 'bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300'
              }`}
            >
              <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              <span>Pending ({pendingCount})</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setStatusFilter('completed');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                statusFilter === 'completed'
                  ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#1E1B18] shadow-sm'
                  : 'bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300'
              }`}
            >
              <CheckCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              <span>Completed ({completedCount})</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across all videos..."
              className="w-full sm:w-64 bg-white dark:bg-[#201E1C] text-stone-800 dark:text-stone-100 text-xs pl-8 pr-3 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A] focus:outline-none focus:border-stone-400 shadow-sm placeholder:text-stone-400"
            />
          </div>
        </div>

        {/* Row 2: Secondary Dropdowns (Drawer Filter, Priority, Sort) */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          {/* Drawer Filter */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] dark:bg-[#1E1D1B] px-2.5 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A]">
            <Filter className="w-3 h-3 text-stone-400" />
            <span className="text-[11px] font-semibold text-stone-500">Drawer:</span>
            <select
              value={drawerFilter}
              onChange={(e) => setDrawerFilter(e.target.value)}
              className="bg-transparent text-stone-800 dark:text-stone-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="all">All Drawers ({compartments.length})</option>
              {compartments.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  {comp.name}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] dark:bg-[#1E1D1B] px-2.5 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A]">
            <span className="text-[11px] font-semibold text-stone-500">Priority:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
              className="bg-transparent text-stone-800 dark:text-stone-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="high">🔴 High (P1)</option>
              <option value="medium">🟡 Medium (P2)</option>
              <option value="low">🟢 Low (P3)</option>
            </select>
          </div>

          {/* Sort Option */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] dark:bg-[#1E1D1B] px-2.5 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A]">
            <span className="text-[11px] font-semibold text-stone-500">Sort:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="bg-transparent text-stone-800 dark:text-stone-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="priority-desc">Priority (High first)</option>
              <option value="newest">Newest added</option>
              <option value="oldest">Oldest added</option>
              <option value="title">Title (A - Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inside Drawer Cabinet Enclosure (The Video List Tray) */}
      <div className="watchdesk-cabinet rounded-[26px] p-4 sm:p-5 md:p-6 border-4 border-[#2A1B13] dark:border-[#1E130D] space-y-4">
        {/* Tray Header */}
        <div className="flex items-center justify-between text-xs text-stone-400 font-semibold px-1">
          <span className="tracking-wider uppercase text-[11px] text-stone-300">
            CATALOG QUEUE
          </span>
          <span className="text-stone-300 text-[11px]">
            {displayedVideos.length} of {totalCount} videos shown
          </span>
        </div>

        {/* Video Items List */}
        {displayedVideos.length === 0 ? (
          <div className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-8 text-center space-y-3 border border-[#EDE8DF] dark:border-[#332F2A]">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              No videos match the current filters or search query.
            </p>
            <button
              onClick={() => {
                setStatusFilter('all');
                setPriorityFilter('all');
                setDrawerFilter('all');
                setSearchQuery('');
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {displayedVideos.map((video, idx) => {
              const isCompleted = video.status === 'completed';
              const playColor = PLAY_BOX_COLORS[idx % PLAY_BOX_COLORS.length];
              const comp = compMap.get(video.drawerId);

              return (
                <div
                  key={video.id}
                  className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-3 sm:p-3.5 border border-[#EDE8DF] dark:border-[#332F2A] hover:border-[#DCD5C8] dark:hover:border-[#4A453D] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm group"
                >
                  {/* Left: Play Box & Metadata */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      onClick={() => onWatchVideo(video)}
                      className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl flex items-center justify-center shrink-0 cursor-pointer overflow-hidden shadow-sm transition-transform group-hover:scale-105"
                      style={{ backgroundColor: playColor }}
                      title="Play Video"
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
                      {/* Drawer Badge + Duration */}
                      <div className="flex items-center gap-2 mb-0.5">
                        <button
                          onClick={() => onNavigateToDrawer(video.drawerId)}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full hover:underline truncate"
                          style={{
                            backgroundColor: `${comp?.accentColor || '#D97706'}20`,
                            color: comp?.accentColor || '#B45309',
                          }}
                          title={`Go to ${comp?.name} drawer`}
                        >
                          🗄️ {comp?.name || 'General'}
                        </button>
                        {video.duration && (
                          <span className="text-[11px] text-stone-400 dark:text-stone-500 font-mono">
                            {video.duration}
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => onWatchVideo(video)}
                        className={`font-bold text-sm sm:text-base text-stone-900 dark:text-[#FAF7F2] truncate cursor-pointer hover:text-amber-800 dark:hover:text-amber-400 transition-colors ${
                          isCompleted ? 'line-through text-stone-400 dark:text-stone-600' : ''
                        }`}
                      >
                        {video.title}
                      </h3>
                      {video.subtitle && (
                        <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">
                          {video.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Priority, Status Toggle & Menu */}
                  <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EFECE5] dark:border-[#282622]">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        video.priority === 'high'
                          ? 'bg-[#FEE2E2] text-[#DC2626] border border-[#FECACA] dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900'
                          : video.priority === 'medium'
                          ? 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900'
                          : 'bg-[#DCFCE7] text-[#16A34A] border border-[#BBF7D0] dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900'
                      }`}
                    >
                      {video.priority === 'high' ? 'HIGH' : video.priority === 'medium' ? 'MED' : 'LOW'}
                    </span>

                    <button
                      onClick={() => handleToggle(video.id, video.status)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                        isCompleted
                          ? 'text-stone-400 dark:text-stone-600 hover:text-stone-600 dark:hover:text-stone-400'
                          : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100'
                      }`}
                      title={isCompleted ? 'Mark as Pending' : 'Mark as Done'}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isCompleted ? 'bg-stone-400 dark:bg-stone-600' : 'bg-[#D97706]'
                        }`}
                      />
                      <span>{isCompleted ? 'Done' : 'Pending'}</span>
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
                            onClick={() => onEditVideo(video)}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#2D2A26] text-left"
                          >
                            <Edit2 className="w-3.5 h-3.5 text-stone-400" />
                            <span>Edit Video</span>
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setMovingVideoId(movingVideoId === video.id ? null : video.id);
                            }}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#2D2A26] text-left"
                          >
                            <MoveRight className="w-3.5 h-3.5 text-stone-400" />
                            <span>Move to Drawer</span>
                          </button>

                          {movingVideoId === video.id && (
                            <div className="p-1 border-t border-stone-100 dark:border-stone-800 bg-stone-50 dark:bg-[#1C1A18] rounded-lg space-y-0.5 mt-1">
                              {compartments
                                .filter((c) => c.id !== video.drawerId)
                                .map((c) => (
                                  <button
                                    key={c.id}
                                    onClick={() => {
                                      sound.playDrawerSlide();
                                      onMoveVideo(video.id, c.id);
                                      setMovingVideoId(null);
                                      setMenuOpenVideoId(null);
                                    }}
                                    className="w-full text-left px-2 py-1 text-[11px] rounded hover:bg-amber-100 dark:hover:bg-amber-950/60 text-stone-800 dark:text-stone-200 truncate"
                                  >
                                    → {c.name}
                                  </button>
                                ))}
                            </div>
                          )}

                          <div className="h-px bg-stone-100 dark:bg-stone-800 my-1"></div>

                          <button
                            onClick={() => {
                              if (window.confirm(`Delete "${video.title}"?`)) {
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
          Click any drawer badge to jump into that compartment · Click play to watch in cinema mode
        </div>
      </div>
    </div>
  );
};
