import React from 'react';
import { Play, CheckCircle, Clock, ArrowRight, X } from 'lucide-react';
import type { VideoItem, Compartment } from '../types';

interface GlobalSearchResultsProps {
  searchQuery: string;
  videos: VideoItem[];
  compartments: Compartment[];
  onSelectDrawer: (drawerId: string) => void;
  onWatchVideo: (video: VideoItem) => void;
  onClearSearch: () => void;
}

export const GlobalSearchResults: React.FC<GlobalSearchResultsProps> = ({
  searchQuery,
  videos,
  compartments,
  onSelectDrawer,
  onWatchVideo,
  onClearSearch,
}) => {
  const compMap = new Map(compartments.map((c) => [c.id, c]));

  const matchingVideos = videos.filter((v) => {
    const q = searchQuery.toLowerCase();
    const titleMatch = v.title.toLowerCase().includes(q);
    const channelMatch = v.channelTitle?.toLowerCase().includes(q) ?? false;
    const notesMatch = v.notes?.toLowerCase().includes(q) ?? false;
    const tagsMatch = v.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
    const compMatch = compMap.get(v.drawerId)?.name.toLowerCase().includes(q) ?? false;
    return titleMatch || channelMatch || notesMatch || tagsMatch || compMatch;
  });

  return (
    <div className="mb-6 p-5 rounded-2xl bg-[#1b1511] border-2 border-amber-600/40 shadow-2xl animate-fadeIn">
      <div className="flex items-center justify-between pb-3 border-b border-amber-950/80 mb-4">
        <div>
          <h3 className="text-sm font-bold text-amber-200 font-mono flex items-center gap-2">
            <span>🔎 Global Search Results for:</span>
            <span className="text-white bg-amber-900/40 px-2 py-0.5 rounded border border-amber-700/50">
              "{searchQuery}"
            </span>
          </h3>
          <p className="text-xs text-stone-400 mt-0.5">
            Found {matchingVideos.length} matching videos across all compartments
          </p>
        </div>

        <button
          onClick={onClearSearch}
          className="flex items-center gap-1 text-xs text-stone-400 hover:text-stone-200 bg-stone-900/60 hover:bg-stone-800 px-2.5 py-1 rounded-lg transition-colors"
        >
          <X className="w-3.5 h-3.5" />
          Clear Search
        </button>
      </div>

      {matchingVideos.length === 0 ? (
        <div className="py-8 text-center text-xs text-stone-500">
          No videos matched "{searchQuery}". Try searching for another topic or title.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {matchingVideos.map((video) => {
            const comp = compMap.get(video.drawerId);
            const isCompleted = video.status === 'completed';

            return (
              <div
                key={video.id}
                className="p-3 rounded-xl bg-[#231a14] border border-amber-950 hover:border-amber-700/60 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="flex gap-3">
                  <div className="relative w-28 h-18 shrink-0 rounded-lg overflow-hidden bg-black aspect-video">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => onWatchVideo(video)}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/20"
                    >
                      <Play className="w-5 h-5 fill-amber-400 text-amber-400" />
                    </button>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase truncate"
                        style={{
                          backgroundColor: `${comp?.themeColor || '#d97706'}30`,
                          color: comp?.themeColor || '#f59e0b',
                        }}
                      >
                        🗄️ {comp?.name || 'General'}
                      </span>
                      <span className={`text-[10px] font-bold ${
                        video.priority === 'high' ? 'text-rose-400' : video.priority === 'medium' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {video.priority === 'high' ? 'P1' : video.priority === 'medium' ? 'P2' : 'P3'}
                      </span>
                    </div>

                    <h4
                      onClick={() => onWatchVideo(video)}
                      className="text-xs font-bold text-stone-200 line-clamp-2 cursor-pointer hover:text-amber-300"
                    >
                      {video.title}
                    </h4>

                    {video.channelTitle && (
                      <p className="text-[11px] text-stone-400 truncate mt-0.5">{video.channelTitle}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-amber-950/60 flex items-center justify-between text-[11px]">
                  <span className={`flex items-center gap-1 ${isCompleted ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {isCompleted ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {isCompleted ? 'Watched' : 'Pending'}
                  </span>

                  <button
                    onClick={() => {
                      onSelectDrawer(video.drawerId);
                      onClearSearch();
                    }}
                    className="flex items-center gap-1 text-amber-400/90 hover:text-amber-200 font-semibold"
                  >
                    <span>Open Drawer</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
