/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RotateCcw, HelpCircle, HelpCircle as Info } from 'lucide-react';
import TheLoom from './TheLoom';
import { FnPreset } from '../types';

interface Scene3BuildProps {
  onComplete: () => void;
}

export default function Scene3Build({ onComplete }: Scene3BuildProps) {
  const [level, setLevel] = useState(0); // 0 to 3
  const [hoveredTerm, setHoveredTerm] = useState<'T(n)' | 'a' | 'T(n/b)' | 'f(n)' | null>(null);

  // We lock parameters to standard T(n) = 2T(n/2) + n for intuitive hand-on learning
  const a = 2;
  const b = 2;
  const f_n: FnPreset = 'linear';

  const handleSplit = () => {
    if (level < 3) {
      setLevel((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setLevel(0);
    setHoveredTerm(null);
  };

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 bg-stage-black text-parchment relative">
      
      {/* Glow decorations */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-balanced-violet/5 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-5xl mx-auto z-10 text-center md:text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="font-display font-bold text-xs uppercase tracking-widest text-balanced-violet flex items-center justify-center md:justify-start gap-2">
            <Sparkles className="w-4 h-4" /> Scene 3 — Build the Machine
          </span>
          <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight mt-1">
            Grow the Splitting Tree
          </h2>
        </div>
        <p className="text-gray-400 text-xs max-w-sm md:text-right">
          Build a standard Merge Sort-like recurrence (<code className="text-balanced-violet font-mono text-xs">T(n) = 2T(n/2) + n</code>) step-by-step to see how formulas represent physical branches.
        </p>
      </div>

      {/* Main Interactive Row */}
      <div className="flex-1 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-6 z-10">
        
        {/* Left column: Loom tree canvas (occupies 7 columns) */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          {/* Tree stage */}
          <div className="relative">
            <TheLoom
              a={a}
              b={b}
              f_n={f_n}
              caseType={null} // neutral color for learning stage
              activeLevel={level}
              highlightTerm={hoveredTerm}
              className="w-full"
            />

            {/* Formula Caption (fades in once level >= 1, fully unlocked at level 3) */}
            <AnimatePresence>
              {level >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full mt-4 bg-graphite-panel/90 border border-gray-800 p-4 rounded-xl flex flex-col items-center justify-center text-center shadow-lg"
                >
                  <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mb-1.5 block">
                    Interactive Recurrence Equation
                  </span>

                  {/* Formula display with interactive variable chips */}
                  <div className="flex items-center justify-center gap-1.5 font-mono text-lg md:text-2xl font-bold text-parchment select-none">
                    {/* T(n) */}
                    <motion.span
                      onMouseEnter={() => setHoveredTerm('T(n)')}
                      onMouseLeave={() => setHoveredTerm(null)}
                      className={`px-2 py-1 rounded cursor-help transition-all ${
                        hoveredTerm === 'T(n)' 
                          ? 'bg-amber-split/25 text-amber-split scale-105 shadow-md border border-amber-split/40' 
                          : 'hover:bg-gray-800 border border-transparent'
                      }`}
                    >
                      T(n)
                    </motion.span>

                    <span>=</span>

                    {/* a */}
                    <motion.span
                      onMouseEnter={() => setHoveredTerm('a')}
                      onMouseLeave={() => setHoveredTerm(null)}
                      className={`px-2 py-1 rounded cursor-help transition-all ${
                        hoveredTerm === 'a' 
                          ? 'bg-cyan-merge/25 text-cyan-merge scale-105 shadow-md border border-cyan-merge/40' 
                          : 'hover:bg-gray-800 border border-transparent'
                      }`}
                    >
                      2
                    </motion.span>

                    <span>T(n /</span>

                    {/* b */}
                    <motion.span
                      onMouseEnter={() => setHoveredTerm('T(n/b)')}
                      onMouseLeave={() => setHoveredTerm(null)}
                      className={`px-2 py-1 rounded cursor-help transition-all ${
                        hoveredTerm === 'T(n/b)' 
                          ? 'bg-balanced-violet/25 text-balanced-violet scale-105 shadow-md border border-balanced-violet/40' 
                          : 'hover:bg-gray-800 border border-transparent'
                      }`}
                    >
                      2
                    </motion.span>

                    <span>) +</span>

                    {/* f(n) */}
                    <motion.span
                      onMouseEnter={() => setHoveredTerm('f(n)')}
                      onMouseLeave={() => setHoveredTerm(null)}
                      className={`px-2 py-1 rounded cursor-help transition-all ${
                        hoveredTerm === 'f(n)' 
                          ? 'bg-amber-split/25 text-amber-split scale-105 shadow-md border border-amber-split/40' 
                          : 'hover:bg-gray-800 border border-transparent'
                      }`}
                    >
                      n
                    </motion.span>
                  </div>

                  {/* Dynamic caption text explaining the hovered variable */}
                  <div className="h-10 mt-3 flex items-center justify-center">
                    <p className="text-xs text-gray-400 max-w-md">
                      {!hoveredTerm && (
                        <span className="text-gray-500 animate-pulse">
                          Hover over any term in the formula above to highlight its physical representation in the tree.
                        </span>
                      )}
                      {hoveredTerm === 'T(n)' && (
                        <span>
                          <strong className="text-amber-split font-semibold">T(n)</strong> is the <strong className="text-white">total work</strong> of the entire tree. It sums up all splits, solutions, and glue work from top to bottom.
                        </span>
                      )}
                      {hoveredTerm === 'a' && (
                        <span>
                          The branching factor <strong className="text-cyan-merge font-semibold">a = 2</strong> represents the number of splits spawned by each parent node at every level.
                        </span>
                      )}
                      {hoveredTerm === 'T(n/b)' && (
                        <span>
                          <strong className="text-balanced-violet font-semibold">T(n/2)</strong> represents each <strong className="text-white">subtree work</strong>. The problem size shrinks by a factor of <strong className="text-white">b = 2</strong> at each step.
                        </span>
                      )}
                      {hoveredTerm === 'f(n)' && (
                        <span>
                          <strong className="text-amber-split font-semibold">f(n) = n</strong> is the <strong className="text-white">glue work</strong>. It represents the cost of dividing and merging the pieces at the current node level.
                        </span>
                      )}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Right column: Interactive controls and live-update counters (occupies 5 columns) */}
        <div className="lg:col-span-5 flex flex-col gap-5 justify-center">
          
          {/* Card containing splitting state controls */}
          <div className="bg-graphite-panel border border-gray-800 p-6 rounded-2xl shadow-xl space-y-5">
            <h3 className="font-display font-semibold text-lg border-b border-gray-800 pb-2">
              Level {level} Accounting
            </h3>

            {/* Three numerical live-updating chips */}
            <div className="space-y-4">
              {/* Piece count chip */}
              <div className="bg-stage-black/50 border border-gray-800/80 p-3.5 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">How many pieces?</span>
                  <span className="text-sm font-semibold text-parchment">Subproblem count (a<sup>level</sup>)</span>
                </div>
                <div className="font-mono text-base bg-cyan-merge/10 text-cyan-merge border border-cyan-merge/30 px-3 py-1 rounded-lg font-bold">
                  {Math.pow(a, level)}
                </div>
              </div>

              {/* Subproblem size chip */}
              <div className="bg-stage-black/50 border border-gray-800/80 p-3.5 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">How big is each piece?</span>
                  <span className="text-sm font-semibold text-parchment">Subproblem size (n/b<sup>level</sup>)</span>
                </div>
                <div className="font-mono text-base bg-balanced-violet/10 text-balanced-violet border border-balanced-violet/30 px-3 py-1 rounded-lg font-bold">
                  {level === 0 ? 'n' : level === 1 ? 'n/2' : level === 2 ? 'n/4' : 'n/8'}
                </div>
              </div>

              {/* Glue overhead work chip */}
              <div className="bg-stage-black/50 border border-gray-800/80 p-3.5 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">How much glue work?</span>
                  <span className="text-sm font-semibold text-parchment">Level merge overhead (a<sup>k</sup> · f(n/b<sup>k</sup>))</span>
                </div>
                <div className="font-mono text-base bg-amber-split/10 text-amber-split border border-amber-split/30 px-3 py-1 rounded-lg font-bold">
                  {level === 0 ? 'n' : level === 1 ? '2 · (n/2) = n' : level === 2 ? '4 · (n/4) = n' : '8 · (n/8) = n'}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleReset}
                disabled={level === 0}
                className="flex-1 py-3 rounded-xl border border-gray-800 bg-stage-black text-gray-400 hover:text-parchment hover:border-gray-700 font-display font-medium transition-all disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>

              <button
                onClick={handleSplit}
                disabled={level >= 3}
                className="flex-2 py-3 rounded-xl bg-balanced-violet hover:bg-balanced-violet/90 text-stage-black font-bold font-display transition-all shadow-lg shadow-balanced-violet/20 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center gap-1.5"
              >
                Split Tree <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Learning Tip Callout */}
          <div className="bg-stage-black/40 border border-gray-800 p-4 rounded-xl flex gap-3 items-start">
            <Info className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-500 leading-relaxed">
              <strong className="text-gray-400">Master Theorem Insight:</strong> Notice that for this specific machine, the total glue work done at EACH depth remains exactly <code className="text-gray-400 font-mono text-[10px]">n</code>. Since all levels cost the same, the entire tree work is balanced! This represents Case 2.
            </p>
          </div>

        </div>

      </div>

      {/* Bottom controls */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900 flex justify-between items-center max-w-5xl mx-auto">
        <span className="text-xs text-gray-500 font-mono">tree-growth-engine v1.1</span>
        <button
          onClick={onComplete}
          disabled={level < 3}
          className="px-6 py-2.5 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-merge/10 disabled:opacity-40 disabled:pointer-events-none"
        >
          See Why We Need This Shortcut <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}
