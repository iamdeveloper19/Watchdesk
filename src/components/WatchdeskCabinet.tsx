import React from 'react';
import type { Compartment, VideoItem } from '../types';
import { sound } from '../utils/sound';
import { Edit2, Trash2, FolderOpen, Plus } from 'lucide-react';

interface WatchdeskCabinetProps {
  compartments: Compartment[];
  videos: VideoItem[];
  onOpenDrawer: (drawerId: string) => void;
  onEditDrawer: (drawer: Compartment) => void;
  onDeleteDrawer: (drawerId: string) => void;
  onOpenNewDrawer: () => void;
  onClearCollection: () => void;
  selectedCollection: string | null;
}

export const WatchdeskCabinet: React.FC<WatchdeskCabinetProps> = ({
  compartments,
  videos,
  onOpenDrawer,
  onEditDrawer,
  onDeleteDrawer,
  onOpenNewDrawer,
  onClearCollection,
  selectedCollection,
}) => {
  const getDrawerStats = (drawerId: string) => {
    const drawerVideos = videos.filter((v) => v.drawerId === drawerId);
    const pending = drawerVideos.filter((v) => v.status === 'pending').length;
    return {
      total: drawerVideos.length,
      pending,
    };
  };

  const handleDrawerClick = (drawerId: string) => {
    sound.playDrawerSlide();
    onOpenDrawer(drawerId);
  };

  return (
    <div className="w-full space-y-3">
      {/* Outer Wooden Cabinet Casing */}
      <div className="watchdesk-cabinet rounded-[26px] p-4 sm:p-5 md:p-6 border-4 border-[#2A1B13] dark:border-[#1E130D]">
        {/* Drawers Grid (2 rows x 4 columns on desktop) */}
        {compartments.length === 0 ? (
          <div className="bg-[#FAF7F2] dark:bg-[#1E1D1B] rounded-2xl p-8 sm:p-10 text-center space-y-3 border border-[#EDE8DF] dark:border-[#332F2A] shadow-inner">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
              <FolderOpen className="w-6 h-6" />
            </div>

            <h3 className="font-bold text-stone-900 dark:text-[#FAF7F2] text-base">
              {selectedCollection
                ? `No drawers assigned to "${selectedCollection}" yet`
                : 'No drawers match the current search'}
            </h3>

            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto leading-relaxed">
              {selectedCollection
                ? `Your existing drawers might be in another collection. Click below to view all drawers or create a new drawer inside "${selectedCollection}".`
                : 'Try adjusting your search query or create a new drawer compartment.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              {selectedCollection && (
                <button
                  onClick={onClearCollection}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[#EDE8DE] dark:bg-[#282622] hover:bg-[#E2DDD3] dark:hover:bg-[#33302B] text-stone-800 dark:text-stone-200 transition-colors shadow-sm"
                >
                  View all drawers
                </button>
              )}

              <button
                onClick={onOpenNewDrawer}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] hover:bg-stone-800 dark:hover:bg-stone-200 text-white dark:text-[#1E1B18] transition-colors shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Create drawer {selectedCollection ? `in "${selectedCollection}"` : ''}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {compartments.map((comp, idx) => {
              const stats = getDrawerStats(comp.id);
              const orderNum = comp.orderNumber || `0${idx + 1}`;

              return (
                <div
                  key={comp.id}
                  onClick={() => handleDrawerClick(comp.id)}
                  className="drawer-card cursor-pointer rounded-2xl bg-[#FAF7F2] dark:bg-[#1E1D1B] p-4 border border-[#EDE8DF] dark:border-[#332F2A] flex flex-col justify-between min-h-[160px] shadow-sm select-none relative group transition-all"
                >
                  {/* Top Row: Number & Colored Accent Stripe */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-medium text-stone-400 dark:text-stone-500">
                        {orderNum}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {/* Hover Actions: Edit / Delete */}
                        <div 
                          className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity mr-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => onEditDrawer(comp)}
                            className="p-1 rounded text-stone-400 hover:text-stone-800 dark:hover:text-stone-100 hover:bg-[#EAE5DB] dark:hover:bg-[#2A2824]"
                            title="Rename / Edit Drawer"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          {compartments.length > 1 && (
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete "${comp.name}" drawer?`)) {
                                onDeleteDrawer(comp.id);
                              }
                            }}
                            className="p-1 rounded text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-[#EAE5DB] dark:hover:bg-[#2A2824]"
                            title="Delete Drawer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      {/* Colored Accent Notch/Stripe */}
                      <div 
                        className="w-12 h-1.5 rounded-full"
                        style={{ backgroundColor: comp.accentColor || '#D97706' }}
                      />
                    </div>
                  </div>

                  {/* Drawer Title & Category */}
                  <div className="mt-1">
                    <h3 className="font-bold text-stone-900 dark:text-[#F5F2EA] text-base sm:text-lg tracking-tight group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">
                      {comp.name}
                    </h3>
                    {comp.category && (
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-400 dark:text-stone-500 mt-0.5">
                        {comp.category}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Row: Counts & Drawer Handle */}
                <div className="pt-4">
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 font-medium">
                    <span>{stats.total} videos</span>
                    <span className={stats.pending > 0 ? "text-[#C2410C] dark:text-[#FB923C] font-semibold" : "text-stone-400 dark:text-stone-600"}>
                      {stats.pending} pending
                    </span>
                  </div>

                  {/* Recessed Drawer Handle */}
                  <div className="w-12 h-1 rounded-full bg-[#E0D8CB] dark:bg-[#38342E] group-hover:bg-[#C8BEAE] dark:group-hover:bg-[#4A453D] transition-colors mx-auto mt-2.5"></div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      {/* Footer Notes below Cabinet */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-semibold text-stone-400 dark:text-stone-500 tracking-wider px-2 gap-1 uppercase">
        <span>TIP - Click a drawer to open its saved videos</span>
        <span>MADE FOR INTENTIONAL LEARNING</span>
      </div>
    </div>
  );
};
