import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Plus, Search, Play, MoreHorizontal, 
  ExternalLink, Edit2, Trash2, MoveRight, Settings
} from 'lucide-react';
import type { Compartment, VideoItem, StatusFilter } from '../types';
import { getYouTubeWatchUrl } from '../utils/youtube';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface WatchdeskDrawerDetailProps {
  compartment: Compartment;
  allCompartments: Compartment[];
  videos: VideoItem[];
  onBackToOverview: () => void;
  onOpenSaveVideoModal: (drawerId: string) => void;
  onEditDrawer: (drawer: Compartment) => void;
  onDeleteDrawer: (drawerId: string) => void;
  onWatchVideo: (video: VideoItem) => void;
  onToggleStatus: (videoId: string) => void;
  onEditVideo: (video: VideoItem) => void;
  onDeleteVideo: (videoId: string) => void;
  onMoveVideo: (videoId: string, targetDrawerId: string) => void;
}

const PLAY_BOX_COLORS = [
  '#94A3B8', // Slate
  '#A8A29E', // Stone
  '#8B9B90', // Sage
  '#A39E93', // Warm sand
  '#8E94A5', // Dusty blue
  '#A58D85', // Dusty clay
];

export const WatchdeskDrawerDetail: React.FC<WatchdeskDrawerDetailProps> = ({
  compartment,
  allCompartments,
  videos,
  onBackToOverview,
  onOpenSaveVideoModal,
  onEditDrawer,
  onDeleteDrawer,
  onWatchVideo,
  onToggleStatus,
  onEditVideo,
  onDeleteVideo,
  onMoveVideo,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpenVideoId, setMenuOpenVideoId] = useState<string | null>(null);
  const [movingVideoId, setMovingVideoId] = useState<string | null>(null);

  const drawerVideos = useMemo(() => {
    return videos.filter((v) => v.drawerId === compartment.id);
  }, [videos, compartment.id]);

  const pendingCount = drawerVideos.filter((v) => v.status === 'pending').length;

  const displayedVideos = useMemo(() => {
    return drawerVideos
      .filter((video) => {
        if (statusFilter !== 'all' && video.status !== statusFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = video.title.toLowerCase().includes(q);
          const matchSub = video.subtitle?.toLowerCase().includes(q) ?? false;
          const matchNotes = video.notes?.toLowerCase().includes(q) ?? false;
          if (!matchTitle && !matchSub && !matchNotes) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const weight = { high: 3, medium: 2, low: 1 };
        if (weight[b.priority] !== weight[a.priority]) {
          return weight[b.priority] - weight[a.priority];
        }
        return b.addedAt - a.addedAt;
      });
  }, [drawerVideos, statusFilter, searchQuery]);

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
    <div className="w-full space-y-6">
      {/* Top Bar: Back to All Drawers */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            sound.playDrawerSlide();
            onBackToOverview();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All drawers</span>
        </button>

        {/* Drawer Management Action */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEditDrawer(compartment)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300 transition-colors shadow-sm"
            title="Configure / Rename Drawer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Configure Drawer</span>
          </button>

          {allCompartments.length > 1 && (
            <button
              onClick={() => {
                if (window.confirm(`Delete "${compartment.name}" drawer and all videos filed inside?`)) {
                  onDeleteDrawer(compartment.id);
                  onBackToOverview();
                }
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              title="Delete Drawer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Drawer Title & Action Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-stone-400 dark:text-stone-500">
            DRAWER {compartment.orderNumber || '01'} / {compartment.category || 'CATEGORY'}
          </span>
          <div className="flex items-center gap-3 mt-1">
            <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-[#FAF7F2]">
              {compartment.name}
            </h1>
            <button
              onClick={() => onEditDrawer(compartment)}
              className="p-1 rounded text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
              title="Rename Drawer"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          {compartment.description && (
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1 max-w-xl">
              {compartment.description}
            </p>
          )}
        </div>

        {/* "+ Save video" Primary Action */}
        <button
          onClick={() => onOpenSaveVideoModal(compartment.id)}
          className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] hover:bg-stone-800 dark:hover:bg-stone-200 text-[#FAF7F2] dark:text-[#1E1B18] transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Save video</span>
        </button>
      </div>

      {/* Filter Tabs & Search Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        {/* Filter Pills */}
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
            All videos
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setStatusFilter('pending');
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              statusFilter === 'pending'
                ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#1E1B18] shadow-sm'
                : 'bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300'
            }`}
          >
            Pending
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setStatusFilter('completed');
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              statusFilter === 'completed'
                ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#1E1B18] shadow-sm'
                : 'bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-700 dark:text-stone-300'
            }`}
          >
            Completed
          </button>
        </div>

        {/* Right Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search this drawer"
            className="w-full sm:w-56 bg-white dark:bg-[#201E1C] text-stone-800 dark:text-stone-100 text-xs pl-8 pr-3 py-1.5 rounded-xl border border-[#EDE8DE] dark:border-[#332F2A] focus:outline-none focus:border-stone-400 shadow-sm placeholder:text-stone-400"
          />
        </div>
      </div>

      {/* Inside Drawer Cabinet Enclosure (The Video List Tray) */}
      <div className="watchdesk-cabinet rounded-[26px] p-4 sm:p-5 md:p-6 border-4 border-[#2A1B13] dark:border-[#1E130D] space-y-4">
        {/* Tray Header */}
        <div className="flex items-center justify-between text-xs text-stone-400 font-semibold px-1">
          <span className="tracking-wider uppercase text-[11px] text-stone-300">
            UP NEXT
          </span>
          <span className="text-stone-300 text-[11px]">
            {pendingCount} pending · Sorted by priority
          </span>
        </div>

        {/* Video Items List */}
        {displayedVideos.length === 0 ? (
          <div className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-8 text-center space-y-3 border border-[#EDE8DF] dark:border-[#332F2A]">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {drawerVideos.length === 0
                ? `No videos filed in "${compartment.name}" yet.`
                : 'No videos match the current filter.'}
            </p>
            <button
              onClick={() => onOpenSaveVideoModal(compartment.id)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18] hover:bg-stone-800 dark:hover:bg-stone-200"
            >
              + Save video to {compartment.name}
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {displayedVideos.map((video, idx) => {
              const isCompleted = video.status === 'completed';
              const playColor = PLAY_BOX_COLORS[idx % PLAY_BOX_COLORS.length];

              return (
                <div
                  key={video.id}
                  className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-3 sm:p-3.5 border border-[#EDE8DF] dark:border-[#332F2A] hover:border-[#DCD5C8] dark:hover:border-[#4A453D] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm group"
                >
                  {/* Left: Play Box / Thumbnail & Video Info */}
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
                      {video.duration && (
                        <p className="text-[11px] text-stone-400 dark:text-stone-500 font-mono mt-0.5">
                          {video.duration}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Priority Pill, Status Toggle, & More Options */}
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
                              {allCompartments
                                .filter((c) => c.id !== compartment.id)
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

        {/* Footer inside Tray */}
        <div className="pt-2 text-center text-[11px] text-stone-400 dark:text-stone-500 font-medium tracking-wide">
          Drag to reorder priority · Open a saved YouTube link · Mark watched when done
        </div>
      </div>

      {/* Bottom Outside Breadcrumb */}
      <div className="text-right text-[11px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-500">
        OPEN DRAWER / {compartment.name}
      </div>
    </div>
  );
};
