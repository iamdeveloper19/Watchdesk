import React, { useState, useEffect } from 'react';
import { X, FolderPlus } from 'lucide-react';
import type { Compartment, Collection } from '../types';
import { sound } from '../utils/sound';

interface DrawerModalProps {
  initialDrawer?: Compartment | null;
  collections: Collection[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (drawerData: Omit<Compartment, 'id' | 'createdAt'> & { id?: string }) => void;
}

const ACCENT_COLORS = [
  { name: 'Terracotta', value: '#D97706' },
  { name: 'Teal', value: '#0D9488' },
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Yellow', value: '#EAB308' },
  { name: 'Coral', value: '#F43F5E' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Violet', value: '#8B5CF6' },
  { name: 'Orange', value: '#F97316' },
];

export const DrawerModal: React.FC<DrawerModalProps> = ({
  initialDrawer,
  collections,
  isOpen,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [collection, setCollection] = useState(collections[0]?.name || 'AI & tools');
  const [description, setDescription] = useState('');
  const [accentColor, setAccentColor] = useState('#D97706');
  const [orderNumber, setOrderNumber] = useState('09');

  useEffect(() => {
    if (initialDrawer) {
      setName(initialDrawer.name);
      setCategory(initialDrawer.category || '');
      setCollection(initialDrawer.collection || collections[0]?.name || 'AI & tools');
      setDescription(initialDrawer.description || '');
      setAccentColor(initialDrawer.accentColor || '#D97706');
      setOrderNumber(initialDrawer.orderNumber || '01');
    } else {
      setName('');
      setCategory('AI ASSISTANT');
      setCollection(collections[0]?.name || 'AI & tools');
      setDescription('');
      setAccentColor('#D97706');
      setOrderNumber('09');
    }
  }, [initialDrawer, collections, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    sound.playClick();
    onSave({
      id: initialDrawer?.id,
      name: name.trim(),
      category: category.trim() || undefined,
      collection: collection || undefined,
      description: description.trim() || undefined,
      accentColor,
      orderNumber,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-lg rounded-3xl bg-[#FAF7F2] dark:bg-[#1E1D1B] border border-[#E5E0D5] dark:border-[#38342E] shadow-2xl overflow-hidden text-[#1E1B18] dark:text-[#EAE5DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EDE8DE] dark:border-[#332F2A] bg-[#F2ECE1] dark:bg-[#262421]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">
                {initialDrawer ? 'Configure Compartment Drawer' : 'New Compartment Drawer'}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Create or rename a dedicated shelf for your targeted learning
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Drawer Name & Order Number */}
          <div className="grid grid-cols-4 gap-3">
            <div className="col-span-3 space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Drawer Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Claude, Next.js, Rust"
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3.5 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm font-semibold"
                required
                autoFocus
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Number
              </label>
              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="01"
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm font-mono text-center"
              />
            </div>
          </div>

          {/* Category & Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Category (e.g. AI ASSISTANT)
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="AI ASSISTANT"
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm uppercase font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                Collection
              </label>
              <select
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm cursor-pointer"
              >
                {collections.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Shelf Description (Optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. A curated shelf of Claude tutorials, workflows and projects."
              className="w-full bg-white dark:bg-[#252320] text-stone-900 dark:text-stone-100 px-3.5 py-2 rounded-xl border border-[#EDE8DE] dark:border-[#3A3630] focus:outline-none focus:border-stone-500 text-xs shadow-sm"
            />
          </div>

          {/* Color Accent Bar */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Accent Color
            </label>
            <div className="grid grid-cols-4 gap-2">
              {ACCENT_COLORS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setAccentColor(item.value)}
                  className={`flex items-center gap-2 p-2 rounded-xl border text-xs transition-all ${
                    accentColor === item.value
                      ? 'border-stone-900 dark:border-stone-100 bg-white dark:bg-[#2B2925] shadow-sm ring-1 ring-stone-900 dark:ring-stone-100'
                      : 'border-[#EDE8DE] dark:border-[#332F2A] bg-[#F7F4EE] dark:bg-[#201E1C] hover:bg-white dark:hover:bg-[#2B2925]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 shadow-inner"
                    style={{ backgroundColor: item.value }}
                  />
                  <span className="truncate text-[11px] text-stone-700 dark:text-stone-300 font-medium">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Card Preview */}
          <div className="pt-2">
            <span className="block text-[11px] font-mono text-stone-400 dark:text-stone-500 mb-1.5 uppercase">
              Cabinet Card Preview:
            </span>
            <div className="rounded-2xl bg-white dark:bg-[#1E1D1B] p-3.5 border border-[#EDE8DF] dark:border-[#332F2A] shadow-sm max-w-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-stone-400 dark:text-stone-500">{orderNumber || '01'}</span>
                <div className="w-12 h-1.5 rounded-full" style={{ backgroundColor: accentColor }}></div>
              </div>
              <h4 className="font-bold text-stone-900 dark:text-[#FAF7F2] text-sm">{name || 'Claude'}</h4>
              <p className="text-[10px] uppercase font-mono text-stone-400 dark:text-stone-500">{category || 'AI ASSISTANT'}</p>
              <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 pt-3">
                <span>0 videos</span>
                <span className="text-[#C2410C] dark:text-[#FB923C]">0 pending</span>
              </div>
            </div>
          </div>

          {/* Footer */}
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
              {initialDrawer ? 'Save Changes' : 'Install Drawer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
