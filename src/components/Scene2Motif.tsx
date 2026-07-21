/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Layers, Shuffle, CheckCircle, Hammer } from 'lucide-react';

interface Scene2MotifProps {
  onComplete: () => void;
}

export default function Scene2Motif({ onComplete }: Scene2MotifProps) {
  const [activeStation, setActiveStation] = useState(0); // 0 to 3

  // Auto loop through stations to show flow, but allow user interaction
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStation((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const stations = [
    {
      title: 'Problem',
      verb: 'THE INCOMING GIANT',
      desc: 'A massive task of size n. Hard to tackle directly without hitting walls.',
      icon: <Layers className="w-5 h-5 text-amber-split" />,
      color: 'border-amber-split/40 bg-amber-split/5 shadow-amber-split/20',
      activeColor: 'border-amber-split bg-amber-split/10 text-amber-split',
      visual: (
        <div className="relative w-full h-24 bg-stage-black/40 rounded-xl flex items-center justify-center overflow-hidden border border-gray-800">
          {/* A tight heap of 16 candies */}
          <div className="relative w-12 h-12">
            {Array.from({ length: 15 }).map((_, i) => {
              const angle = i * (Math.PI / 7);
              const radius = Math.sqrt(i) * 3.5;
              const x = 50 + Math.cos(angle) * radius * 4;
              const y = 50 + Math.sin(angle) * radius * 4;
              return (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-amber-split"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                />
              );
            })}
          </div>
        </div>
      ),
    },
    {
      title: 'Split',
      verb: 'DIVIDE THE FORCES',
      desc: 'Cut the task into a smaller, self-similar subproblems of size n/b.',
      icon: <Shuffle className="w-5 h-5 text-cyan-merge" />,
      color: 'border-cyan-merge/40 bg-cyan-merge/5 shadow-cyan-merge/20',
      activeColor: 'border-cyan-merge bg-cyan-merge/10 text-cyan-merge',
      visual: (
        <div className="relative w-full h-24 bg-stage-black/40 rounded-xl flex items-center justify-center overflow-hidden border border-gray-800">
          {/* Splitting representation */}
          <div className="w-full px-4 flex justify-between items-center relative">
            {/* Split paths */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <line x1="50%" y1="15" x2="25%" y2="70" stroke="#4CC9F0" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="50%" y1="15" x2="75%" y2="70" stroke="#4CC9F0" strokeWidth="1" strokeDasharray="3,3" />
            </svg>
            {/* Parent pile */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-merge flex flex-wrap p-0.5 justify-center items-center">
              <div className="w-1 h-1 rounded-full bg-white" />
            </div>
            {/* Left child */}
            <div className="w-4 h-4 rounded-full bg-cyan-merge/60 mt-14 flex p-0.5 justify-center items-center">
              <div className="w-1 h-1 rounded-full bg-white" />
            </div>
            {/* Right child */}
            <div className="w-4 h-4 rounded-full bg-cyan-merge/60 mt-14 flex p-0.5 justify-center items-center">
              <div className="w-1 h-1 rounded-full bg-white" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Solve',
      verb: 'CONQUER INSTANTLY',
      desc: 'When subproblems reach a tiny size (base case), solve them without further division.',
      icon: <CheckCircle className="w-5 h-5 text-balanced-violet" />,
      color: 'border-balanced-violet/40 bg-balanced-violet/5 shadow-balanced-violet/20',
      activeColor: 'border-balanced-violet bg-balanced-violet/10 text-balanced-violet',
      visual: (
        <div className="relative w-full h-24 bg-stage-black/40 rounded-xl flex items-center justify-center overflow-hidden border border-gray-800">
          {/* A sequence of solved separate individual candies */}
          <div className="flex gap-3 items-center">
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ scale: [0.9, 1.1, 0.9] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                className="w-3.5 h-3.5 rounded-full bg-balanced-violet flex items-center justify-center relative shadow-md shadow-balanced-violet/30"
              >
                <div className="absolute inset-0 rounded-full border border-white/50" />
              </motion.div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Glue',
      verb: 'COMBINE THE ANSWERS',
      desc: 'Spend f(n) effort stitching child results back into parent solutions.',
      icon: <Hammer className="w-5 h-5 text-amber-split" />,
      color: 'border-amber-split/40 bg-amber-split/5 shadow-amber-split/20',
      activeColor: 'border-amber-split bg-amber-split/10 text-amber-split',
      visual: (
        <div className="relative w-full h-24 bg-stage-black/40 rounded-xl flex items-center justify-center overflow-hidden border border-gray-800">
          {/* Stitching items back together */}
          <div className="w-full px-4 flex justify-between items-center relative">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <line x1="25%" y1="70" x2="50%" y2="25" stroke="#FF6A3D" strokeWidth="1.5" strokeDasharray="3,3" />
              <line x1="75%" y1="70" x2="50%" y2="25" stroke="#FF6A3D" strokeWidth="1.5" strokeDasharray="3,3" />
            </svg>
            <div className="w-3 h-3 rounded-full bg-amber-split/40 mt-12" />
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-split flex items-center justify-center shadow-lg shadow-amber-split/40">
              <span className="text-[8px] font-bold text-stage-black">64</span>
            </div>
            <div className="w-3 h-3 rounded-full bg-amber-split/40 mt-12" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 bg-stage-black text-parchment relative">
      
      {/* Decorative banner background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-0.5 bg-gradient-to-r from-transparent via-gray-800 to-transparent pointer-events-none" />

      {/* Title block */}
      <div className="w-full max-w-5xl mx-auto z-10 text-center md:text-left">
        <span className="font-display font-bold text-xs uppercase tracking-widest text-cyan-merge flex items-center justify-center md:justify-start gap-2">
          <Sparkles className="w-4 h-4" /> Scene 2 — The Skeleton of Recursion
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mt-2 text-parchment">
          Four Actions, Over and Over
        </h2>
        <p className="text-gray-400 mt-2 text-sm max-w-xl">
          Every divide-and-conquer algorithm flows like a conveyor belt through these exact four stations. Master this cycle, and you master the recurrence tree.
        </p>
      </div>

      {/* Horizontal Conveyor Belt Grid */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 my-8 z-10">
        {stations.map((st, idx) => {
          const isActive = idx === activeStation;
          
          return (
            <motion.div
              key={st.title}
              onClick={() => setActiveStation(idx)}
              className={`cursor-pointer rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 transform ${
                isActive 
                  ? `${st.activeColor} shadow-xl scale-[1.03] ring-1 ring-offset-2 ring-offset-stage-black`
                  : 'border-gray-800 bg-graphite-panel/60 text-gray-400 hover:border-gray-700 hover:text-parchment'
              }`}
              style={{
                borderColor: isActive ? undefined : '',
                boxShadow: isActive ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '',
              }}
            >
              <div>
                {/* Station Header */}
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    {st.icon}
                    <h3 className="font-display font-bold text-lg tracking-tight text-parchment">
                      {st.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-gray-500">
                    S-0{idx + 1}
                  </span>
                </div>

                <span className={`text-[9px] font-mono tracking-widest uppercase block mb-2 font-bold ${isActive ? 'text-parchment' : 'text-gray-500'}`}>
                  {st.verb}
                </span>

                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {st.desc}
                </p>
              </div>

              {/* Dynamic Station Visualizer */}
              {st.visual}

              {/* Progress Connector */}
              {idx < 3 && (
                <div className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-20">
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-parchment animate-pulse' : 'text-gray-700'}`} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Focus detail bar */}
      <div className="w-full max-w-2xl mx-auto z-10 bg-graphite-panel border border-gray-800 p-5 rounded-2xl text-center md:text-left flex flex-col md:flex-row items-center gap-4 shadow-xl">
        <div className="p-3 bg-stage-black rounded-xl border border-gray-800">
          {stations[activeStation].icon}
        </div>
        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Focusing on:</span>
          <h4 className="font-display font-semibold text-parchment text-base leading-tight">
            Station {activeStation + 1}: {stations[activeStation].title}
          </h4>
          <p className="text-xs text-gray-400 mt-1">
            {activeStation === 0 && "The initial recurrence size 'n' lives here. It dictates the total height of the tree."}
            {activeStation === 1 && "Splitting parameter 'a' dictates branch density, while 'b' dictates how quickly size shrinks."}
            {activeStation === 2 && "The leaves. Total leaves count is 'n^(log_b a)'. It represents raw base-case complexity."}
            {activeStation === 3 && "Glue cost 'f(n)' represents the non-recursive overhead (merging/sorting/combining)."}
          </p>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900 flex justify-between items-center max-w-5xl mx-auto">
        <span className="text-xs text-gray-500 font-mono">conveyor-belt-motif v1.0</span>
        <button
          onClick={onComplete}
          className="px-6 py-2.5 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-merge/10"
        >
          Let's Build the Tree <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}
