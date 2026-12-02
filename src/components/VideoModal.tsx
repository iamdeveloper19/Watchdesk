import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check, AlertCircle, Bookmark } from 'lucide-react';
import type { VideoItem, Compartment, Priority, VideoStatus } from '../types';
import { extractYouTubeId, fetchYouTubeMetadata, getYouTubeThumbnail } from '../utils/youtube';
import { sound } from '../utils/sound';
import { YoutubeIcon } from './YoutubeIcon';

interface VideoModalProps {
  initialVideo?: VideoItem | null;
  prefilledUrl?: string;
  prefilledTitle?: string;
  compartments: Compartment[];
  activeDrawerId: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: (videoData: Omit<VideoItem, 'id' | 'addedAt'> & { id?: string }) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  initialVideo,
  prefilledUrl,
  prefilledTitle,
  compartments,
  activeDrawerId,
  isOpen,
  onClose,
  onSave,
}) => {
  const [url, setUrl] = useState('');
  const [youtubeId, setYoutubeId] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [channelTitle, setChannelTitle] = useState('');
  const [drawerId, setDrawerId] = useState(activeDrawerId);
  const [priority, setPriority] = useState<Priority>('high');
  const [status, setStatus] = useState<VideoStatus>('pending');
  const [notes, setNotes] = useState('');
  const [duration, setDuration] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialVideo) {
      setUrl(initialVideo.youtubeUrl);
      setYoutubeId(initialVideo.youtubeId);
      setTitle(initialVideo.title);
      setSubtitle(initialVideo.subtitle || '');
      setChannelTitle(initialVideo.channelTitle || '');
      setDrawerId(initialVideo.drawerId);
      setPriority(initialVideo.priority);
      setStatus(initialVideo.status);
      setNotes(initialVideo.notes || '');
      setDuration(initialVideo.duration || '');
      setError(null);
    } else if (prefilledUrl) {
      setUrl(prefilledUrl);
      setTitle(prefilledTitle || '');
      setSubtitle('');
      setChannelTitle('');
      setDrawerId(activeDrawerId || (compartments[0]?.id ?? ''));
      setPriority('high');
      setStatus('pending');
      setNotes('');
      setDuration('');
      setError(null);

      // Auto-extract ID and fetch metadata
      const id = extractYouTubeId(prefilledUrl);
      if (id) {
        setYoutubeId(id);
        setIsFetching(true);
        fetchYouTubeMetadata(id)
          .then((meta) => {
            if (meta?.title && !prefilledTitle) setTitle(meta.title);
            if (meta?.authorName) setChannelTitle(meta.authorName);
          })
          .catch(() => {})
          .finally(() => setIsFetching(false));
      }
    } else {
      setUrl('');
      setYoutubeId('');
      setTitle('');
      setSubtitle('');
      setChannelTitle('');
      setDrawerId(activeDrawerId || (compartments[0]?.id ?? ''));
      setPriority('high');
      setStatus('pending');
      setNotes('');
      setDuration('');
      setError(null);
    }
  }, [initialVideo, prefilledUrl, prefilledTitle, activeDrawerId, compartments, isOpen]);

  if (!isOpen) return null;

  const handleUrlChange = async (newUrl: string) => {
    setUrl(newUrl);
    setError(null);
    const id = extractYouTubeId(newUrl);

    if (id) {
      setYoutubeId(id);
      setIsFetching(true);
      try {
        const meta = await fetchYouTubeMetadata(id);
        if (meta?.title && !title) {
          setTitle(meta.title);
        }
        if (meta?.authorName && !channelTitle) {
          setChannelTitle(meta.authorName);
        }
      } catch {
        // fallback
      } finally {
        setIsFetching(false);
      }
    } else {
      setYoutubeId('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!youtubeId) {
      setError('Please provide a valid YouTube video URL or ID.');
      return;
    }
    if (!title.trim()) {
      setError('Please provide a video title.');
      return;
    }
    if (!drawerId) {
      setError('Please select a compartment drawer.');
      return;
    }

    sound.playClick();

    onSave({
      id: initialVideo?.id,
      youtubeUrl: url || `https://www.youtube.com/watch?v=${youtubeId}`,
      youtubeId,
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      channelTitle: channelTitle.trim() || undefined,
      thumbnailUrl: getYouTubeThumbnail(youtubeId),
      drawerId,
      priority,
      status,
      notes: notes.trim() || undefined,
      duration: duration.trim() || undefined,
      completedAt: status === 'completed' ? (initialVideo?.completedAt || Date.now()) : undefined,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-xl max-h-[90vh] flex flex-col rounded-3xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#E5E0D5] dark:border-[#38342E] shadow-2xl overflow-hidden text-[#1E1B18] dark:text-[#EAE5DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EDE8DE] dark:border-[#332F2A] bg-[#F2ECE1] dark:bg-[#262421]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600">
              <YoutubeIcon className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900 dark:text-[#FAF7F2]">
                {initialVideo ? 'Edit Saved Video' : 'Save Video to Drawer'}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                File this video into your prioritized learning shelf
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-[#EAE5DB] dark:hover:bg-[#332F2A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-rose-950/50 border border-red-200 dark:border-rose-900 text-red-700 dark:text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          {/* YouTube Link / ID Input */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              YouTube Video Link or ID *
            </label>
            <div className="relative">
              <input
                type="text"
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or youtu.be/..."
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3.5 py-2.5 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm font-mono"
                required
              />
              {isFetching && (
                <div className="absolute right-3 top-2.5 flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" />
                  Fetching...
                </div>
              )}
            </div>
          </div>

          {/* Preview Thumbnail if ID detected */}
          {youtubeId && (
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-[#252320] border border-[#EDE8DE] dark:border-[#3A3630] shadow-sm">
              <img
                src={getYouTubeThumbnail(youtubeId)}
                alt="Thumbnail"
                className="w-24 h-15 object-cover rounded-xl border border-stone-200 dark:border-stone-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${youtubeId}/0.jpg`;
                }}
              />
              <div className="flex-1 min-w-0 text-xs text-stone-600 dark:text-stone-400">
                <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">Video ID: {youtubeId}</span>
                <p className="truncate text-stone-500 dark:text-stone-300 mt-0.5">{title || 'Fetching video details...'}</p>
              </div>
            </div>
          )}

          {/* Title */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Video Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Claude Code: Complete Beginner's Guide"
              className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3.5 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm font-medium"
              required
            />
          </div>

          {/* Subtitle / Focus Note */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Subtitle / Focus Note
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Build your first real project from the terminal"
              className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3.5 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm"
            />
          </div>

          {/* Compartment & Priority Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Drawer Selection */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Assign to Drawer *
              </label>
              <select
                value={drawerId}
                onChange={(e) => setDrawerId(e.target.value)}
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm cursor-pointer font-medium"
                required
              >
                {compartments.map((comp) => (
                  <option key={comp.id} value={comp.id}>
                    🗄️ {comp.orderNumber ? `${comp.orderNumber} - ` : ''}{comp.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Watch Priority */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Watch Priority
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPriority('high')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    priority === 'high'
                      ? 'bg-[#FEE2E2] text-[#DC2626] border border-[#FECACA] ring-2 ring-red-400 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900'
                      : 'bg-white dark:bg-[#252320] text-stone-600 dark:text-stone-400 border border-[#EDE8DE] dark:border-[#3A3630] hover:bg-stone-50'
                  }`}
                >
                  HIGH
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('medium')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    priority === 'medium'
                      ? 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] ring-2 ring-amber-400 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900'
                      : 'bg-white dark:bg-[#252320] text-stone-600 dark:text-stone-400 border border-[#EDE8DE] dark:border-[#3A3630] hover:bg-stone-50'
                  }`}
                >
                  MED
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('low')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    priority === 'low'
                      ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#BBF7D0] ring-2 ring-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900'
                      : 'bg-white dark:bg-[#252320] text-stone-600 dark:text-stone-400 border border-[#EDE8DE] dark:border-[#3A3630] hover:bg-stone-50'
                  }`}
                >
                  LOW
                </button>
              </div>
            </div>
          </div>

          {/* Status & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Status
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setStatus('pending')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    status === 'pending'
                      ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18] shadow-sm'
                      : 'bg-white dark:bg-[#252320] text-stone-600 dark:text-stone-400 border border-[#EDE8DE] dark:border-[#3A3630]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" /> Pending
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('completed')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    status === 'completed'
                      ? 'bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18] shadow-sm'
                      : 'bg-white dark:bg-[#252320] text-stone-600 dark:text-stone-400 border border-[#EDE8DE] dark:border-[#3A3630]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" /> Done
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Duration (e.g. 40:15)
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="40:15"
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Study Notes / Reason to Watch
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Key concepts or questions..."
              rows={2}
              className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 p-2.5 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm resize-none"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#EDE8DE] dark:border-[#332F2A]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-semibold text-stone-600 dark:text-stone-400 hover:bg-[#EAE5DB] dark:hover:bg-[#2B2824]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] hover:bg-stone-800 dark:hover:bg-stone-200 text-white dark:text-[#1E1B18] shadow-sm transition-all active:scale-[0.98]"
            >
              {initialVideo ? 'Update Video' : 'Save to Drawer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
