export type Priority = 'high' | 'medium' | 'low';
export type VideoStatus = 'pending' | 'completed';
export type ThemeMode = 'light' | 'dark';

export interface Collection {
  id: string;
  name: string;
  color: string;
}

export interface Compartment {
  id: string;
  name: string;
  category?: string; // e.g. "AI ASSISTANT", "AUTOMATION", "BUILD & SHIP"
  collection?: string; // e.g. "AI & tools", "Development", "Design", "Personal learning"
  description?: string;
  accentColor?: string; // e.g. "#D97706"
  themeColor?: string; // alias for accentColor
  icon?: string;
  orderNumber?: string; // e.g. "01"
  createdAt: number;
}

export interface VideoItem {
  id: string;
  youtubeUrl: string;
  youtubeId: string;
  title: string;
  subtitle?: string; // e.g. "Build your first real project from the terminal"
  channelTitle?: string;
  thumbnailUrl: string;
  drawerId: string; // matches Compartment.id
  priority: Priority;
  status: VideoStatus;
  notes?: string;
  tags?: string[];
  duration?: string;
  addedAt: number;
  completedAt?: number;
}

export type StatusFilter = 'all' | 'pending' | 'completed';
export type PriorityFilter = 'all' | 'high' | 'medium' | 'low';
export type SortOption = 'priority-desc' | 'newest' | 'oldest' | 'title';
export type NavView = 'my-drawers' | 'all-videos' | 'watch-history';
