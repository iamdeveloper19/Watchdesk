import React, { useState, useEffect } from 'react';
import { X, Tag, Trash2 } from 'lucide-react';
import type { Collection } from '../types';
import { sound } from '../utils/sound';

interface CollectionModalProps {
  initialCollection?: Collection | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (collectionData: { id?: string; name: string; color: string }) => void;
  onDelete?: (collectionId: string) => void;
}

const COLOR_OPTIONS = [
  '#94A3B8', // Slate
  '#F59E0B', // Amber
  '#3B82F6', // Blue
  '#EC4899', // Pink
  '#10B981', // Emerald
  '#8B5CF6', // Violet
  '#F97316', // Orange
  '#EF4444', // Red
  '#14B8A6', // Teal
];

export const CollectionModal: React.FC<CollectionModalProps> = ({
  initialCollection,
  isOpen,
  onClose,
  onSave,
  onDelete,
}) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#F59E0B');

  useEffect(() => {
    if (initialCollection) {
      setName(initialCollection.name);
      setColor(initialCollection.color || '#F59E0B');
    } else {
      setName('');
      setColor('#F59E0B');
    }
  }, [initialCollection, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    sound.playClick();
    onSave({
      id: initialCollection?.id,
      name: name.trim(),
      color,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-sm rounded-3xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#E5E0D5] dark:border-[#38342E] shadow-2xl overflow-hidden text-[#1E1B18] dark:text-[#EAE5DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EDE8DE] dark:border-[#332F2A] bg-[#F2ECE1] dark:bg-[#262421]">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400">
              <Tag className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold">
              {initialCollection ? 'Rename Collection' : 'New Collection'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Collection Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. AI & tools, System Design"
              className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm font-medium"
              required
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Color Dot
            </label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full transition-transform ${
                    color === c ? 'ring-2 ring-stone-900 dark:ring-stone-100 scale-110' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 flex items-center justify-between border-t border-[#EDE8DE] dark:border-[#332F2A]">
            {initialCollection && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Delete collection "${initialCollection.name}"?`)) {
                    onDelete(initialCollection.id);
                    onClose();
                  }
                }}
                className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-semibold"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            ) : <span />}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-stone-600 dark:text-stone-400 hover:bg-[#EAE5DB] dark:hover:bg-[#2D2A26]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#1E1B18] dark:bg-[#FAF7F2] text-white dark:text-[#1E1B18] hover:bg-stone-800 dark:hover:bg-stone-200 transition-all"
              >
                {initialCollection ? 'Save' : 'Create'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
