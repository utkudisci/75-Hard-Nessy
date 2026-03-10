/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutGrid,
  Calendar as CalendarIcon,
  Image as ImageIcon,
  Trophy,
  History,
  Settings,
  TrendingUp,
  X,
} from 'lucide-react';

type ViewType = 'dashboard' | 'calendar' | 'gallery' | 'badges' | 'history' | 'settings' | 'stats';

interface RadialMenuProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  t: (key: string) => string;
}

const getMenuItems = (t: (key: string) => string) => [
  { id: 'dashboard', icon: LayoutGrid, label: t('nav.today'), color: 'bg-emerald-500' },
  { id: 'stats', icon: TrendingUp, label: t('nav.stats'), color: 'bg-blue-500' },
  { id: 'calendar', icon: CalendarIcon, label: t('nav.days'), color: 'bg-purple-500' },
  { id: 'gallery', icon: ImageIcon, label: t('nav.photos'), color: 'bg-pink-500' },
  { id: 'badges', icon: Trophy, label: t('nav.badges'), color: 'bg-yellow-500' },
  { id: 'history', icon: History, label: t('nav.history'), color: 'bg-orange-500' },
  { id: 'settings', icon: Settings, label: t('nav.settings'), color: 'bg-zinc-600' },
];

export default function RadialMenu({ currentView, onViewChange, t }: RadialMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const menuItems = getMenuItems(t);

  const handleItemClick = (viewId: string) => {
    onViewChange(viewId as ViewType);
    setIsOpen(false);
  };

  const currentItem = menuItems.find(item => item.id === currentView) || menuItems[0];

  // Calculate positions for wide arc menu (240 degrees)
  const getItemPosition = (index: number, total: number) => {
    // Spread items in 240 degrees (-210 to +30)
    const startAngle = -210;
    const endAngle = 30;
    const angle = ((startAngle + ((endAngle - startAngle) / (total - 1)) * index) * Math.PI) / 180;
    const radius = 130; // Increased distance
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  return (
    <>
      {/* Backdrop and slide up animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 pb-8"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm -z-10"
            />
            
            {/* Menu Container */}
            <div className="relative flex justify-center items-end h-72">
              {/* Menu Items - Wide Arc */}
              {menuItems.map((item, index) => {
                const pos = getItemPosition(index, menuItems.length);
                const isActive = currentView === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1, 
                      x: pos.x,
                      y: pos.y - 100, // Move up more
                    }}
                    exit={{ 
                      opacity: 0, 
                      scale: 0.5, 
                      x: 0, 
                      y: 0 
                    }}
                    transition={{ 
                      type: 'spring',
                      stiffness: 350,
                      damping: 22,
                    }}
                    onClick={() => handleItemClick(item.id)}
                    className={`absolute left-1/2 bottom-0 w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all ${
                      isActive ? item.color : 'bg-zinc-800'
                    } ${isActive ? 'text-white' : 'text-zinc-300'} border-2 ${isActive ? 'border-white/40' : 'border-white/10'}`}
                    style={{ marginLeft: '-32px' }}
                  >
                    <item.icon size={20} />
                    <span className="text-[9px] font-bold mt-0.5">{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button - Fixed at bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${
            isOpen ? 'bg-red-500' : currentItem.color
          } text-white border-4 border-black`}
        >
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {isOpen ? <X size={28} /> : <currentItem.icon size={28} />}
          </motion.div>
          
          {/* Pulse animation when closed */}
          {!isOpen && (
            <motion.div
              className={`absolute inset-0 rounded-full ${currentItem.color}`}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </motion.button>

        {/* Current View Label */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider whitespace-nowrap"
          >
            {currentItem.label}
          </motion.div>
        )}
      </div>
    </>
  );
}
