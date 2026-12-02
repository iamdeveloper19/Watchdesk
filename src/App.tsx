import { useState, useEffect } from 'react';
import type { Compartment, VideoItem, VideoStatus, NavView, Collection, ThemeMode } from './types';
import { 
  loadCompartments, saveCompartments, 
  loadVideos, saveVideos,
  loadCollections, saveCollections,
  loadTheme, saveTheme, resetToDefaults
} from './utils/storage';
import { WatchdeskSidebar } from './components/WatchdeskSidebar';
import { WatchdeskHeader } from './components/WatchdeskHeader';
import { WatchdeskCabinet } from './components/WatchdeskCabinet';
import { WatchdeskDrawerDetail } from './components/WatchdeskDrawerDetail';
import { WatchdeskAllVideos } from './components/WatchdeskAllVideos';
import { WatchdeskHistory } from './components/WatchdeskHistory';
import { VideoModal } from './components/VideoModal';
import { DrawerModal } from './components/DrawerModal';
import { CollectionModal } from './components/CollectionModal';
import { WatchModal } from './components/WatchModal';
import { YouTubeShareModal } from './components/YouTubeShareModal';
import { sound } from './utils/sound';

export function App() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [compartments, setCompartments] = useState<Compartment[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [theme, setTheme] = useState<ThemeMode>('light');
  
  // Navigation State
  const [currentView, setCurrentView] = useState<NavView>('my-drawers');
  const [activeDrawerId, setActiveDrawerId] = useState<string | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);
  const [prefilledUrl, setPrefilledUrl] = useState<string>('');
  const [prefilledTitle, setPrefilledTitle] = useState<string>('');
  const [targetDrawerForNewVideo, setTargetDrawerForNewVideo] = useState<string>('');

  const [isDrawerModalOpen, setIsDrawerModalOpen] = useState(false);
  const [editingDrawer, setEditingDrawer] = useState<Compartment | null>(null);

  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);

  const [watchingVideo, setWatchingVideo] = useState<VideoItem | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Initial load & URL query listener (for 1-click YouTube Share / Bookmarklet)
  useEffect(() => {
    const loadedTheme = loadTheme();
    setTheme(loadedTheme);
    if (loadedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    setCollections(loadCollections());
    setCompartments(loadCompartments());
    setVideos(loadVideos());

    // Check if opened via YouTube share bookmarklet or extension (?url=...&title=...)
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const incomingUrl = params.get('url') || params.get('add') || params.get('video') || params.get('v');
      const incomingTitle = params.get('title') || '';
      const incomingDrawer = params.get('drawer') || '';

      if (incomingUrl) {
        setPrefilledUrl(incomingUrl);
        setPrefilledTitle(incomingTitle);
        if (incomingDrawer) {
          setTargetDrawerForNewVideo(incomingDrawer);
        }
        setIsVideoModalOpen(true);
        // Clean URL query without page reload
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, []);

  // Theme Toggle
  const handleToggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    saveTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // State savers
  const updateCollections = (newCols: Collection[]) => {
    setCollections(newCols);
    saveCollections(newCols);
  };

  const updateCompartments = (newComps: Compartment[]) => {
    setCompartments(newComps);
    saveCompartments(newComps);
  };

  const updateVideos = (newVideos: VideoItem[]) => {
    setVideos(newVideos);
    saveVideos(newVideos);
  };

  // Restore defaults
  const handleRestoreDefaults = () => {
    sound.playChime();
    const defaults = resetToDefaults();
    setCollections(defaults.collections);
    setCompartments(defaults.compartments);
    setVideos(defaults.videos);
    setSelectedCollection(null);
    setSearchQuery('');
  };

  // --- Collection Actions ---
  const handleSaveCollection = (colData: { id?: string; name: string; color: string }) => {
    if (colData.id) {
      const oldCol = collections.find((c) => c.id === colData.id);
      const updated = collections.map((c) =>
        c.id === colData.id ? { ...c, name: colData.name, color: colData.color } : c
      );
      updateCollections(updated);

      if (oldCol && oldCol.name !== colData.name) {
        const updatedComps = compartments.map((comp) =>
          comp.collection === oldCol.name ? { ...comp, collection: colData.name } : comp
        );
        updateCompartments(updatedComps);
        if (selectedCollection === oldCol.name) {
          setSelectedCollection(colData.name);
        }
      }
    } else {
      const newCol: Collection = {
        id: `col-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        name: colData.name,
        color: colData.color,
      };
      updateCollections([...collections, newCol]);
    }
    setEditingCollection(null);
  };

  const handleDeleteCollection = (collectionId: string) => {
    sound.playClick();
    const colToDelete = collections.find((c) => c.id === collectionId);
    const updated = collections.filter((c) => c.id !== collectionId);
    updateCollections(updated);

    if (colToDelete && selectedCollection === colToDelete.name) {
      setSelectedCollection(null);
    }
  };

  // --- Drawer Actions (Add, Rename, Delete) ---
  const handleSaveDrawer = (drawerData: Omit<Compartment, 'id' | 'createdAt'> & { id?: string }) => {
    if (drawerData.id) {
      const updated = compartments.map((c) =>
        c.id === drawerData.id ? { ...c, ...drawerData } : c
      );
      updateCompartments(updated);
    } else {
      const newDrawer: Compartment = {
        ...drawerData,
        id: `drawer-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        createdAt: Date.now(),
      };
      const updated = [...compartments, newDrawer];
      updateCompartments(updated);
    }
    setEditingDrawer(null);
  };

  const handleDeleteDrawer = (drawerId: string) => {
    sound.playClick();
    const remaining = compartments.filter((c) => c.id !== drawerId);
    updateCompartments(remaining);

    const remainingVideos = videos.filter((v) => v.drawerId !== drawerId);
    updateVideos(remainingVideos);

    if (activeDrawerId === drawerId) {
      setActiveDrawerId(null);
    }
  };

  // --- Video Actions ---
  const handleSaveVideo = (videoData: Omit<VideoItem, 'id' | 'addedAt'> & { id?: string }) => {
    if (videoData.id) {
      const updated = videos.map((v) =>
        v.id === videoData.id
          ? {
              ...v,
              ...videoData,
              tags: videoData.tags || [],
            }
          : v
      );
      updateVideos(updated);
    } else {
      const newVideo: VideoItem = {
        ...videoData,
        id: `v-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        tags: videoData.tags || [],
        addedAt: Date.now(),
      };
      updateVideos([newVideo, ...videos]);
    }
    setEditingVideo(null);
    setPrefilledUrl('');
    setPrefilledTitle('');
  };

  const handleDeleteVideo = (videoId: string) => {
    sound.playClick();
    const updated = videos.filter((v) => v.id !== videoId);
    updateVideos(updated);
    if (watchingVideo?.id === videoId) {
      setWatchingVideo(null);
    }
  };

  const handleToggleVideoStatus = (videoId: string) => {
    const updated: VideoItem[] = videos.map((v) => {
      if (v.id === videoId) {
        const nextStatus: VideoStatus = v.status === 'pending' ? 'completed' : 'pending';
        return {
          ...v,
          status: nextStatus,
          completedAt: nextStatus === 'completed' ? Date.now() : undefined,
        };
      }
      return v;
    });
    updateVideos(updated);

    if (watchingVideo && watchingVideo.id === videoId) {
      setWatchingVideo({
        ...watchingVideo,
        status: watchingVideo.status === 'pending' ? 'completed' : 'pending',
        completedAt: watchingVideo.status === 'pending' ? Date.now() : undefined,
      });
    }
  };

  const handleMoveVideo = (videoId: string, targetDrawerId: string) => {
    const updated = videos.map((v) =>
      v.id === videoId ? { ...v, drawerId: targetDrawerId } : v
    );
    updateVideos(updated);
  };

  const handleUpdateNotes = (videoId: string, notes: string) => {
    const updated = videos.map((v) =>
      v.id === videoId ? { ...v, notes } : v
    );
    updateVideos(updated);
    if (watchingVideo && watchingVideo.id === videoId) {
      setWatchingVideo({ ...watchingVideo, notes });
    }
  };

  const handleClearAllCompleted = () => {
    sound.playClick();
    const updated = videos.map((v) =>
      v.status === 'completed'
        ? { ...v, status: 'pending' as VideoStatus, completedAt: undefined }
        : v
    );
    updateVideos(updated);
  };

  const handleNavigateToDrawer = (drawerId: string) => {
    setActiveDrawerId(drawerId);
    setCurrentView('my-drawers');
    setSelectedCollection(null);
  };

  const activeCompartment = compartments.find((c) => c.id === activeDrawerId);

  // Smart collection matching
  const matchCollection = (compCollection?: string, sel?: string | null) => {
    if (!sel) return true;
    if (!compCollection) return false;
    const c = compCollection.trim().toLowerCase();
    const s = sel.trim().toLowerCase();
    return c === s || c.startsWith(s) || s.startsWith(c) || c.includes(s) || s.includes(c);
  };

  // Search & Collection filtered drawers in overview
  const displayedCompartments = compartments.filter((c) => {
    if (selectedCollection && !matchCollection(c.collection, selectedCollection)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = c.name.toLowerCase().includes(q);
      const matchCat = c.category?.toLowerCase().includes(q) ?? false;
      const matchDesc = c.description?.toLowerCase().includes(q) ?? false;
      const hasMatchingVideo = videos.some(
        (v) => v.drawerId === c.id && v.title.toLowerCase().includes(q)
      );
      return matchName || matchCat || matchDesc || hasMatchingVideo;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F7F5F0] dark:bg-[#141312] text-[#1E1B18] dark:text-[#EAE5DB] flex flex-col md:flex-row antialiased transition-colors duration-200">
      {/* Left Sidebar */}
      <WatchdeskSidebar
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          if (view === 'my-drawers') {
            setActiveDrawerId(null);
          }
        }}
        collections={collections}
        selectedCollection={selectedCollection}
        onSelectCollection={(col) => {
          setSelectedCollection(col);
          setCurrentView('my-drawers');
          setActiveDrawerId(null);
        }}
        onOpenAddCollection={() => {
          setEditingCollection(null);
          setIsCollectionModalOpen(true);
        }}
        onOpenEditCollection={(col) => {
          setEditingCollection(col);
          setIsCollectionModalOpen(true);
        }}
        onDeleteCollection={handleDeleteCollection}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 p-5 sm:p-8 md:p-10 max-w-6xl w-full mx-auto space-y-6">
        {/* VIEW 1: Overview "My drawers" */}
        {currentView === 'my-drawers' && !activeDrawerId && (
          <div className="space-y-6 animate-fadeIn">
            <WatchdeskHeader
              totalDrawers={compartments.length}
              filteredDrawersCount={displayedCompartments.length}
              totalVideos={videos.length}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenNewDrawerModal={() => {
                setEditingDrawer(null);
                setIsDrawerModalOpen(true);
              }}
              activeCollection={selectedCollection}
              onClearFilter={() => {
                setSelectedCollection(null);
                setSearchQuery('');
              }}
              onRestoreDefaults={handleRestoreDefaults}
            />

            <WatchdeskCabinet
              compartments={displayedCompartments}
              videos={videos}
              onOpenDrawer={(id) => setActiveDrawerId(id)}
              onEditDrawer={(drawer) => {
                setEditingDrawer(drawer);
                setIsDrawerModalOpen(true);
              }}
              onDeleteDrawer={handleDeleteDrawer}
              onOpenNewDrawer={() => {
                setEditingDrawer(null);
                setIsDrawerModalOpen(true);
              }}
              onClearCollection={() => setSelectedCollection(null)}
              selectedCollection={selectedCollection}
            />
          </div>
        )}

        {/* VIEW 2: Drawer Detail (e.g. Claude) */}
        {currentView === 'my-drawers' && activeDrawerId && activeCompartment && (
          <div className="animate-fadeIn">
            <WatchdeskDrawerDetail
              compartment={activeCompartment}
              allCompartments={compartments}
              videos={videos}
              onBackToOverview={() => setActiveDrawerId(null)}
              onOpenSaveVideoModal={(drawerId) => {
                setEditingVideo(null);
                setPrefilledUrl('');
                setPrefilledTitle('');
                setTargetDrawerForNewVideo(drawerId);
                setIsVideoModalOpen(true);
              }}
              onEditDrawer={(drawer) => {
                setEditingDrawer(drawer);
                setIsDrawerModalOpen(true);
              }}
              onDeleteDrawer={handleDeleteDrawer}
              onWatchVideo={(video) => setWatchingVideo(video)}
              onToggleStatus={handleToggleVideoStatus}
              onEditVideo={(video) => {
                setEditingVideo(video);
                setIsVideoModalOpen(true);
              }}
              onDeleteVideo={handleDeleteVideo}
              onMoveVideo={handleMoveVideo}
            />
          </div>
        )}

        {/* VIEW 3: "All videos" View */}
        {currentView === 'all-videos' && (
          <WatchdeskAllVideos
            videos={videos}
            compartments={compartments}
            onWatchVideo={(video) => setWatchingVideo(video)}
            onToggleStatus={handleToggleVideoStatus}
            onEditVideo={(video) => {
              setEditingVideo(video);
              setIsVideoModalOpen(true);
            }}
            onDeleteVideo={handleDeleteVideo}
            onMoveVideo={handleMoveVideo}
            onNavigateToDrawer={handleNavigateToDrawer}
            onOpenSaveVideoModal={() => {
              setEditingVideo(null);
              setPrefilledUrl('');
              setPrefilledTitle('');
              setTargetDrawerForNewVideo(compartments[0]?.id || '');
              setIsVideoModalOpen(true);
            }}
          />
        )}

        {/* VIEW 4: "Watch history" View */}
        {currentView === 'watch-history' && (
          <WatchdeskHistory
            videos={videos}
            compartments={compartments}
            onWatchVideo={(video) => setWatchingVideo(video)}
            onToggleStatus={handleToggleVideoStatus}
            onDeleteVideo={handleDeleteVideo}
            onNavigateToDrawer={handleNavigateToDrawer}
            onClearAllCompleted={handleClearAllCompleted}
          />
        )}
      </main>

      {/* Video Modal (Add / Edit) */}
      {isVideoModalOpen && (
        <VideoModal
          initialVideo={editingVideo}
          prefilledUrl={prefilledUrl}
          prefilledTitle={prefilledTitle}
          compartments={compartments}
          activeDrawerId={targetDrawerForNewVideo || activeDrawerId || compartments[0]?.id || ''}
          isOpen={isVideoModalOpen}
          onClose={() => {
            setIsVideoModalOpen(false);
            setEditingVideo(null);
            setPrefilledUrl('');
            setPrefilledTitle('');
          }}
          onSave={handleSaveVideo}
        />
      )}

      {/* Drawer Modal (New / Rename / Configure Drawer) */}
      {isDrawerModalOpen && (
        <DrawerModal
          initialDrawer={editingDrawer}
          collections={collections}
          isOpen={isDrawerModalOpen}
          onClose={() => {
            setIsDrawerModalOpen(false);
            setEditingDrawer(null);
          }}
          onSave={handleSaveDrawer}
        />
      )}

      {/* Collection Modal (Add / Rename / Delete Collection) */}
      {isCollectionModalOpen && (
        <CollectionModal
          initialCollection={editingCollection}
          isOpen={isCollectionModalOpen}
          onClose={() => {
            setIsCollectionModalOpen(false);
            setEditingCollection(null);
          }}
          onSave={handleSaveCollection}
          onDelete={handleDeleteCollection}
        />
      )}

      {/* Watch Modal (Cinema Embed Player with Study Notes) */}
      {watchingVideo && (
        <WatchModal
          video={watchingVideo}
          compartment={compartments.find((c) => c.id === watchingVideo.drawerId)}
          onClose={() => setWatchingVideo(null)}
          onToggleStatus={handleToggleVideoStatus}
          onUpdateNotes={handleUpdateNotes}
        />
      )}

      {/* 1-Click YouTube Share / Bookmarklet Helper Modal */}
      <YouTubeShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}

export default App;
