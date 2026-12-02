import React, { useState } from 'react';
import { X, ExternalLink, CheckCircle, Clock, FileText, Sparkles } from 'lucide-react';
import type { VideoItem, Compartment } from '../types';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';

interface WatchModalProps {
  video: VideoItem;
  compartment?: Compartment;
  onClose: () => void;
  onToggleStatus: (videoId: string) => void;
  onUpdateNotes: (videoId: string, notes: string) => void;
}

export const WatchModal: React.FC<WatchModalProps> = ({
  video,
  compartment,
  onClose,
  onToggleStatus,
  onUpdateNotes,
}) => {
  const [notes, setNotes] = useState(video.notes || '');
  const [savedNotesMessage, setSavedNotesMessage] = useState(false);

  const handleNotesSave = () => {
    onUpdateNotes(video.id, notes);
    setSavedNotesMessage(true);
    setTimeout(() => setSavedNotesMessage(false), 2000);
  };

  const handleCompleteToggle = () => {
    if (video.status === 'pending') {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D97706', '#10B981', '#3B82F6'],
      });
      sound.playChime();
    } else {
      sound.playClick();
    }
    onToggleStatus(video.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-[#FAF7F2] border border-[#E5E0D5] shadow-2xl overflow-hidden text-[#1E1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EDE8DE] bg-[#F2ECE1]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span 
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: `${compartment?.accentColor || '#D97706'}20`,
                color: compartment?.accentColor || '#B45309',
                border: `1px solid ${compartment?.accentColor || '#D97706'}40`,
              }}
            >
              Drawer: {compartment?.name || 'General'}
            </span>

            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              video.priority === 'high' 
                ? 'bg-rose-100 text-rose-700 border border-rose-300' 
                : video.priority === 'medium'
                ? 'bg-amber-100 text-amber-700 border border-amber-300'
                : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
            }`}>
              {video.priority === 'high' ? 'HIGH PRIORITY' : video.priority === 'medium' ? 'MEDIUM' : 'LOW'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCompleteToggle}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                video.status === 'pending'
                  ? 'bg-[#1E1B18] text-white hover:bg-stone-800'
                  : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              {video.status === 'pending' ? 'Mark Completed' : 'Watched (Done)'}
            </button>

            <a
              href={getYouTubeWatchUrl(video.youtubeId)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:bg-[#EAE5DB] text-stone-600 transition-colors"
              title="Open on YouTube"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[#EAE5DB] text-stone-600 transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Player Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* 16:9 Video Embed Player */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-lg border border-stone-200">
            <iframe
              src={getYouTubeEmbedUrl(video.youtubeId)}
              title={video.title}
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Details & Notes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                {video.title}
              </h2>

              {video.subtitle && (
                <p className="text-sm text-stone-600">
                  {video.subtitle}
                </p>
              )}

              <div className="flex items-center gap-3 text-xs text-stone-400 font-medium pt-1">
                {video.channelTitle && <span>By {video.channelTitle}</span>}
                {video.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {video.duration}
                  </span>
                )}
                <span>Added: {new Date(video.addedAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Study Notes Card */}
            <div className="p-4 rounded-2xl bg-white border border-[#EDE8DE] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-stone-500" /> Study Notes
                  </span>
                  {savedNotesMessage && (
                    <span className="text-xs text-emerald-600 flex items-center gap-1 animate-fadeIn">
                      <Sparkles className="w-3 h-3" /> Saved!
                    </span>
                  )}
                </div>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Jot down key takeaways or code snippets..."
                  rows={3}
                  className="w-full text-xs bg-[#FAF7F2] text-stone-800 p-2.5 rounded-xl border border-[#EDE8DE] focus:outline-none focus:border-stone-500 resize-none placeholder:text-stone-400"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNotesSave}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-[#1E1B18] text-white hover:bg-stone-800 transition-colors"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
