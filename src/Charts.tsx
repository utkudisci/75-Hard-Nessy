/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { DayProgress } from './types';

interface ChartsProps {
  history: DayProgress[];
}

// Simple CSS-based bar chart
export function WeeklyProgressChart({ history }: ChartsProps) {
  const last7Days = history.slice(-7);
  const maxValue = 6;

  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
      <h3 className="text-sm font-bold mb-4">Last 7 Days</h3>
      <div className="flex items-end justify-between h-32 gap-2">
        {last7Days.map((day, idx) => {
          const completed = day.completed === 1 ? 6 : 
            (day.workout1 + day.workout2 + day.diet + (day.water >= 3.78 ? 1 : 0) + day.reading + day.photo);
          const height = (completed / maxValue) * 100;
          
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`w-full rounded-t-lg ${completed === 6 ? 'bg-emerald-500' : 'bg-emerald-500/50'}`}
              />
              <span className="text-[9px] text-zinc-500">D{day.day}</span>
            </div>
          );
        })}
        {last7Days.length === 0 && (
          <div className="w-full text-center text-zinc-500 text-xs py-8">No data yet</div>
        )}
      </div>
    </div>
  );
}

export function WaterIntakeChart({ history }: ChartsProps) {
  const last7Days = history.slice(-7);
  const maxWater = 4;

  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
      <h3 className="text-sm font-bold mb-4">Water (L)</h3>
      <div className="flex items-end justify-between h-32 gap-2">
        {last7Days.map((day, idx) => {
          const height = Math.min((day.water / maxWater) * 100, 100);
          
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`w-full rounded-t-lg ${day.water >= 3.78 ? 'bg-blue-500' : 'bg-blue-500/50'}`}
              />
              <span className="text-[9px] text-zinc-500">{day.water.toFixed(1)}</span>
            </div>
          );
        })}
        {last7Days.length === 0 && (
          <div className="w-full text-center text-zinc-500 text-xs py-8">No data</div>
        )}
      </div>
    </div>
  );
}

export function TaskCompletionChart({ history }: ChartsProps) {
  if (history.length === 0) return null;

  const tasks = [
    { name: 'W1', completed: history.filter(d => d.workout1).length, icon: '💪' },
    { name: 'W2', completed: history.filter(d => d.workout2).length, icon: '🏃' },
    { name: 'Diet', completed: history.filter(d => d.diet).length, icon: '🥗' },
    { name: 'Water', completed: history.filter(d => d.water >= 3.78).length, icon: '💧' },
    { name: 'Read', completed: history.filter(d => d.reading).length, icon: '📖' },
    { name: 'Photo', completed: history.filter(d => d.photo).length, icon: '📸' },
  ];

  const maxDays = history.length;

  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
      <h3 className="text-sm font-bold mb-4">Task Completion</h3>
      <div className="space-y-2">
        {tasks.map((task, idx) => {
          const percentage = (task.completed / maxDays) * 100;
          
          return (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-lg w-6">{task.icon}</span>
              <div className="flex-1">
                <div className="flex justify-between text-[10px] text-zinc-400 mb-1">
                  <span>{task.name}</span>
                  <span>{Math.round(percentage)}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OverallProgressChart({ history }: ChartsProps) {
  const completed = history.filter(d => d.completed === 1).length;
  const incomplete = history.length - completed;
  const remaining = Math.max(0, 75 - history.length);
  
  const total = 75;
  const completedPercent = (completed / total) * 100;
  const incompletePercent = (incomplete / total) * 100;
  const remainingPercent = (remaining / total) * 100;

  // SVG circle progress
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  
  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
      <h3 className="text-sm font-bold mb-4">Overall</h3>
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#27272A"
              strokeWidth="10"
            />
            {/* Completed */}
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#10B981"
              strokeWidth="10"
              strokeLinecap="round"
              initial={{ strokeDasharray: 0, strokeDashoffset: 0 }}
              animate={{ 
                strokeDasharray: `${circumference * (completedPercent / 100)} ${circumference}`,
                strokeDashoffset: 0 
              }}
              transition={{ duration: 1 }}
            />
            {/* Incomplete */}
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#EF4444"
              strokeWidth="10"
              strokeLinecap="round"
              initial={{ strokeDasharray: 0, strokeDashoffset: 0 }}
              animate={{ 
                strokeDasharray: `${circumference * (incompletePercent / 100)} ${circumference}`,
                strokeDashoffset: -circumference * (completedPercent / 100)
              }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black">{completed}</span>
            <span className="text-[9px] text-zinc-500">/75 days</span>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-4 mt-3">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[10px] text-zinc-400">{completed} Done</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-[10px] text-zinc-400">{incomplete} Miss</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-zinc-700" />
          <span className="text-[10px] text-zinc-400">{remaining} Left</span>
        </div>
      </div>
    </div>
  );
}

// Mini streak chart for dashboard
export function MiniStreakChart({ history }: ChartsProps) {
  const last14Days = history.slice(-14);
  
  return (
    <div className="flex gap-1">
      {last14Days.map((day, idx) => (
        <motion.div
          key={idx}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: idx * 0.05 }}
          className={`w-2 h-6 rounded-sm ${
            day.completed === 1 ? 'bg-emerald-500' : 
            day.day < (history[history.length - 1]?.day || 0) ? 'bg-red-500/50' : 'bg-zinc-800'
          }`}
        />
      ))}
      {Array.from({ length: Math.max(0, 14 - last14Days.length) }).map((_, idx) => (
        <div key={`empty-${idx}`} className="w-2 h-6 rounded-sm bg-zinc-800/50" />
      ))}
    </div>
  );
}
