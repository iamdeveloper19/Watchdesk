import React, { useState, useMemo } from 'react';
import { 
  Play, CheckCircle, Clock, ExternalLink, 
  Trash2, Edit2, MoveRight, Plus, Search, Filter, 
  CheckCheck, FolderInput
} from 'lucide-react';
import type { Compartment, VideoItem, PriorityFilter, StatusFilter, SortOption } from '../types';
import { getYouTubeWatchUrl } from '../utils/youtube';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface DrawerInteriorProps {
  compartment: Compartment;
  allCompartments: Compartment[];
  videos: VideoItem[];
  onOpenVideoModal: (drawerId?: string) => void;
  onEditVideo: (video: VideoItem) => void;
  onDeleteVideo: (videoId: string) => void;
  onToggleStatus: (videoId: string) => void;
  onMoveVideo: (videoId: string, targetDrawerId: string) => void;
  onWatchVideo: (video: VideoItem) => void;
}

export const DrawerInterior: React.FC<DrawerInteriorProps> = ({
  compartment,
  allCompartments,
  videos,
  onOpenVideoModal,
  onEditVideo,
  onDeleteVideo,
  onToggleStatus,
  onMoveVideo,
  onWatchVideo,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('priority-desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [movingVideoId, setMovingVideoId] = useState<string | null>(null);

  // Filter videos belonging to this drawer
  const drawerVideos = useMemo(() => {
    return videos.filter((v) => v.drawerId === compartment.id);
  }, [videos, compartment.id]);

  // Overall stats for this drawer
  const stats = useMemo(() => {
    const total = drawerVideos.length;
    const completed = drawerVideos.filter((v) => v.status === 'completed').length;
    const pending = total - completed;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, percent };
  }, [drawerVideos]);

  // Filtered & sorted videos
  const displayedVideos = useMemo(() => {
    return drawerVideos
      .filter((video) => {
        // Status filter
        if (statusFilter !== 'all' && video.status !== statusFilter) return false;

        // Priority filter
        if (priorityFilter !== 'all' && video.priority !== priorityFilter) return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = video.title.toLowerCase().includes(q);
          const matchesChannel = video.channelTitle?.toLowerCase().includes(q) ?? false;
          const matchesNotes = video.notes?.toLowerCase().includes(q) ?? false;
          const matchesTags = video.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
          if (!matchesTitle && !matchesChannel && !matchesNotes && !matchesTags) return false;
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
  }, [drawerVideos, statusFilter, priorityFilter, sortOption, searchQuery]);

  const handleToggleComplete = (videoId: string, currentStatus: string) => {
    if (currentStatus === 'pending') {
      confetti({
        particleCount: 50,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#d4af37', '#10b981', '#3b82f6'],
      });
      sound.playChime();
    } else {
      sound.playClick();
    }
    onToggleStatus(videoId);
  };

  return (
    <div className="mt-4 rounded-2xl bg-[#181310] border-2 border-amber-900/50 shadow-2xl overflow-hidden">
      {/* Interior Top Tray Header */}
      <div 
        className="p-5 sm:p-6 border-b border-amber-950/80"
        style={{
          background: `linear-gradient(180deg, ${compartment.themeColor || '#d97706'}15 0%, #1c1612 100%)`
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span 
                className="w-3.5 h-3.5 rounded-full shadow-md"
                style={{ backgroundColor: compartment.themeColor || '#d97706' }}
              />
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#faf7f2] font-['Cinzel',serif]">
                {compartment.name} Compartment
              </h2>
            </div>
            {compartment.description && (
              <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-2xl">
                {compartment.description}
              </p>
            )}
          </div>

          {/* Quick Action & Drawer Progress */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenVideoModal(compartment.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-amber-50 shadow-lg shadow-amber-950/50 transition-all active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              File Video in this Drawer
            </button>
          </div>
        </div>

        {/* Progress Tracker Bar */}
        <div className="mt-5 p-3 rounded-xl bg-[#120e0b]/80 border border-amber-950/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-amber-300 font-bold">
              {stats.pending} Pending to Watch
            </span>
            <span className="text-stone-500">•</span>
            <span className="text-emerald-400 font-bold">
              {stats.completed} Completed
            </span>
            <span className="text-stone-500">•</span>
            <span className="text-stone-400">
              {stats.total} Total Filed
            </span>
          </div>

          {/* Progress % */}
          <div className="flex items-center gap-3 w-full sm:w-64">
            <div className="flex-1 h-2 rounded-full bg-stone-900 overflow-hidden border border-amber-950">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
            <span className="text-xs font-mono font-bold text-stone-300 min-w-[36px] text-right">
              {stats.percent}%
            </span>
          </div>
        </div>
      </div>

      {/* Control Bar: Filters, Sorting & Search */}
      <div className="p-4 bg-[#14100c] border-b border-amber-950/70 flex flex-wrap items-center justify-between gap-3">
        {/* Status Filter Tabs (Pending, Completed, All) */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#1c1511] border border-amber-950/80">
          <button
            onClick={() => {
              sound.playClick();
              setStatusFilter('all');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              statusFilter === 'all'
                ? 'bg-amber-600 text-amber-50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setStatusFilter('pending');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              statusFilter === 'pending'
                ? 'bg-amber-500/25 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            Pending ({stats.pending})
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setStatusFilter('completed');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              statusFilter === 'completed'
                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
            Completed ({stats.completed})
          </button>
        </div>

        {/* Priority Filter & Sorting */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Priority Pill Filter */}
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[11px] font-mono text-stone-500 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Priority:
            </span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
              className="bg-[#1c1511] text-stone-200 text-xs px-2.5 py-1.5 rounded-lg border border-amber-950 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="high">🔴 High Priority (P1)</option>
              <option value="medium">🟡 Medium Priority (P2)</option>
              <option value="low">🟢 Low Priority (P3)</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1 text-xs">
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="bg-[#1c1511] text-stone-200 text-xs px-2.5 py-1.5 rounded-lg border border-amber-950 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="priority-desc">Sort: Priority (Urgent First)</option>
              <option value="newest">Sort: Newest Added</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="title">Sort: Title A-Z</option>
            </select>
          </div>

          {/* Search inside this drawer */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-stone-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in drawer..."
              className="bg-[#1c1511] text-stone-100 pl-8 pr-3 py-1.5 rounded-lg border border-amber-950 focus:outline-none focus:border-amber-500 text-xs placeholder:text-stone-600 w-36 sm:w-48"
            />
          </div>
        </div>
      </div>

      {/* Video Dossier Cards Grid */}
      <div className="p-4 sm:p-6 bg-[#16110e]/90 min-h-[300px]">
        {displayedVideos.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-950/40 border border-amber-900/40 flex items-center justify-center text-amber-500 shadow-inner">
              <FolderInput className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-stone-300">
              {drawerVideos.length === 0
                ? `No videos filed in "${compartment.name}" yet`
                : 'No videos match the current filters'}
            </h3>
            <p className="text-xs text-stone-500 max-w-sm">
              {drawerVideos.length === 0
                ? 'Save your prioritized YouTube videos (like Claude tutorials, system design talks, or tech reviews) right into this compartment.'
                : 'Try adjusting your pending/completed filter or search keywords.'}
            </p>
            {drawerVideos.length === 0 && (
              <button
                onClick={() => onOpenVideoModal(compartment.id)}
                className="mt-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-md transition-all"
              >
                + Add First Video to {compartment.name}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedVideos.map((video) => {
              const isCompleted = video.status === 'completed';

              return (
                <div
                  key={video.id}
                  className={`group relative rounded-xl border flex flex-col justify-between transition-all duration-200 overflow-hidden ${
                    isCompleted
                      ? 'bg-[#1a1511]/70 border-stone-800/80 opacity-85 hover:opacity-100'
                      : video.priority === 'high'
                      ? 'bg-[#221712] border-amber-700/50 shadow-md hover:border-amber-500/80 hover:shadow-amber-950/50'
                      : 'bg-[#1e1713] border-amber-900/30 hover:border-amber-700/50'
                  }`}
                >
                  {/* Top Thumbnail Section */}
                  <div className="relative aspect-video w-full bg-black overflow-hidden">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.youtubeId}/0.jpg`;
                      }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                    {/* Watch Play Button Hover Overlay */}
                    <button
                      onClick={() => onWatchVideo(video)}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]"
                      title="Watch in Desk Player"
                    >
                      <div className="w-12 h-12 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </button>

                    {/* Top Left: Priority Pill */}
                    <div className="absolute top-2.5 left-2.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-md uppercase tracking-wider backdrop-blur-md ${
                          video.priority === 'high'
                            ? 'bg-rose-950/90 text-rose-200 border border-rose-700'
                            : video.priority === 'medium'
                            ? 'bg-amber-950/90 text-amber-200 border border-amber-700'
                            : 'bg-emerald-950/90 text-emerald-200 border border-emerald-700'
                        }`}
                      >
                        {video.priority === 'high' ? '🔴 Priority 1' : video.priority === 'medium' ? '🟡 Priority 2' : '🟢 Priority 3'}
                      </span>
                    </div>

                    {/* Top Right: Status Badge */}
                    <div className="absolute top-2.5 right-2.5">
                      <button
                        onClick={() => handleToggleComplete(video.id, video.status)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shadow-md backdrop-blur-md ${
                          isCompleted
                            ? 'bg-emerald-600/90 text-emerald-50 border border-emerald-400'
                            : 'bg-stone-900/80 text-stone-300 border border-stone-700 hover:border-amber-400 hover:text-amber-300'
                        }`}
                        title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
                      >
                        <CheckCircle className={`w-3.5 h-3.5 ${isCompleted ? 'fill-emerald-200 text-emerald-900' : ''}`} />
                        <span>{isCompleted ? 'Watched' : 'Mark Done'}</span>
                      </button>
                    </div>

                    {/* Bottom Right: Duration Badge */}
                    {video.duration && (
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-black/80 text-stone-200 border border-stone-800">
                        {video.duration}
                      </span>
                    )}
                  </div>

                  {/* Card Content Section */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      {/* Video Title */}
                      <h4
                        onClick={() => onWatchVideo(video)}
                        className={`text-sm font-bold line-clamp-2 cursor-pointer hover:text-amber-400 transition-colors ${
                          isCompleted ? 'line-through text-stone-400' : 'text-[#f5f0e6]'
                        }`}
                        title={video.title}
                      >
                        {video.title}
                      </h4>

                      {/* Channel Name */}
                      {video.channelTitle && (
                        <p className="text-xs text-amber-400/80 font-medium mt-1 truncate">
                          {video.channelTitle}
                        </p>
                      )}

                      {/* Notes snippet if present */}
                      {video.notes && (
                        <div className="mt-2 p-2 rounded-lg bg-[#140e0b]/90 border border-amber-950/60 text-xs text-stone-300 line-clamp-2 font-mono leading-relaxed">
                          "{video.notes}"
                        </div>
                      )}

                      {/* Tags */}
                      {video.tags && video.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {video.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-stone-900/80 text-stone-400 border border-stone-800"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Actions Footer */}
                    <div className="pt-3 border-t border-amber-950/60 flex items-center justify-between text-xs text-stone-400">
                      {/* Move Drawer Dropdown */}
                      <div className="relative">
                        <button
                          onClick={() => setMovingVideoId(movingVideoId === video.id ? null : video.id)}
                          className="flex items-center gap-1 text-[11px] hover:text-amber-300 transition-colors py-1"
                          title="Move to another compartment drawer"
                        >
                          <MoveRight className="w-3 h-3 text-amber-500" />
                          <span>Move Drawer</span>
                        </button>

                        {/* Dropdown Menu for Target Drawer */}
                        {movingVideoId === video.id && (
                          <div className="absolute left-0 bottom-full mb-1 w-48 rounded-xl bg-[#221a15] border border-amber-800/80 shadow-2xl p-1 z-30 animate-fadeIn text-xs">
                            <span className="block px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-amber-400/80">
                              Send to Compartment:
                            </span>
                            {allCompartments
                              .filter((c) => c.id !== compartment.id)
                              .map((c) => (
                                <button
                                  key={c.id}
                                  onClick={() => {
                                    sound.playDrawerSlide();
                                    onMoveVideo(video.id, c.id);
                                    setMovingVideoId(null);
                                  }}
                                  className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-amber-600/20 text-stone-200 hover:text-amber-200 truncate"
                                >
                                  🗄️ {c.name}
                                </button>
                              ))}
                          </div>
                        )}
                      </div>

                      {/* Secondary Actions */}
                      <div className="flex items-center gap-2">
                        <a
                          href={getYouTubeWatchUrl(video.youtubeId)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-stone-400 hover:text-red-400 transition-colors"
                          title="Open on YouTube"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => onEditVideo(video)}
                          className="p-1 text-stone-400 hover:text-amber-300 transition-colors"
                          title="Edit Video Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete "${video.title}" from this drawer?`)) {
                              onDeleteVideo(video.id);
                            }
                          }}
                          className="p-1 text-stone-500 hover:text-rose-400 transition-colors"
                          title="Delete Video"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
