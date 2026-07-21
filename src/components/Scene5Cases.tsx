/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Zap, Target, SlidersHorizontal, Scale, Eye } from 'lucide-react';
import TheLoom from './TheLoom';
import { FnPreset, MasterTheoremCase } from '../types';

interface Scene5CasesProps {
  onComplete: () => void;
}

interface CaseDetails {
  caseId: MasterTheoremCase;
  name: string;
  subtitle: string;
  color: 'case1' | 'case2' | 'case3';
  accentHex: string;
  realWorldPairing: string;
  pairingDesc: string;
  a: number;
  b: number;
  f_n: FnPreset;
  equationChip: string;
  translation: string;
  narrative: string;
}

export default function Scene5Cases({ onComplete }: Scene5CasesProps) {
  const [activeCase, setActiveCase] = useState<MasterTheoremCase>('case1');

  const casesData: Record<MasterTheoremCase, CaseDetails> = {
    case1: {
      caseId: 'case1',
      name: 'Case 1: The Leaf-Heavy Machine',
      subtitle: 'GLUE IS CHEAP, LEAVES DOMINATE',
      color: 'case1',
      accentHex: '#4CC9F0', // Cyan
      realWorldPairing: 'Leaf Traversal / Search',
      pairingDesc: 'Binary Search or parsing hierarchical files: you barely do any work at each step, almost all the "cost" is just how many times you can split.',
      a: 3,
      b: 2,
      f_n: 'constant',
      equationChip: 'Θ(n^(log_b a))',
      translation: 'The total time complexity is entirely determined by the number of leaves in the tree.',
      narrative: 'Because the merge/glue work at each level is negligible (constant 1), the workload scales up exponentially at the bottom. The massive army of leaves is where 99% of the computation happens. Thus, the leaves dictate the final complexity.'
    },
    case2: {
      caseId: 'case2',
      name: 'Case 2: The Balanced Machine',
      subtitle: 'PERFECT WORK EQUILIBRIUM',
      color: 'case2',
      accentHex: '#B084F5', // Violet
      realWorldPairing: 'Merge Sort Algorithm',
      pairingDesc: 'Merge Sort: combining two sorted halves costs roughly the same (linear) as the size of the problem, maintaining a perfect tie.',
      a: 2,
      b: 2,
      f_n: 'linear',
      equationChip: 'Θ(n^(log_b a) · log n)',
      translation: 'Multiply one level’s cost by the height of the tree (log n).',
      narrative: 'A perfect equilibrium. The cost of gluing results at each level perfectly matches the cost of splitting them. Since every horizontal layer of the tree does the exact same amount of work, we calculate the complexity by multiplying the cost of one level by the depth of the tree.'
    },
    case3: {
      caseId: 'case3',
      name: 'Case 3: The Root-Heavy Machine',
      subtitle: 'GLUE IS EXPENSIVE, ROOT DOMINATES',
      color: 'case3',
      accentHex: '#FF6A3D', // Amber
      realWorldPairing: 'Matrix Merge Step',
      pairingDesc: 'Strassen-style matrix multiplication merge step: combining sub-results is incredibly expensive, completely overshadowing the split parts.',
      a: 2,
      b: 2,
      f_n: 'quadratic',
      equationChip: 'Θ(f(n))',
      translation: 'The complexity is simply the cost of the top-level merge work.',
      narrative: 'Here, the glue cost f(n) is exceptionally heavy. The root level does so much work that as we travel down the tree, the subproblems shrink in cost faster than they grow in quantity. The bottom levels are practically free. The top level wins the race entirely.'
    }
  };

  const currentCase = casesData[activeCase];

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 bg-stage-black text-parchment relative">
      
      {/* Dynamic background ambient glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full filter blur-[150px] pointer-events-none transition-all duration-700" 
        style={{ backgroundColor: `${currentCase.accentHex}08` }}
      />

      {/* Top Header */}
      <div className="w-full max-w-5xl mx-auto z-10 text-center md:text-left">
        <span className="font-display font-bold text-xs uppercase tracking-widest text-balanced-violet flex items-center justify-center md:justify-start gap-2">
          <Sparkles className="w-4 h-4" /> Scene 5 — The Three Case Machines
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mt-1">
          Meet the Three Archetypes
        </h2>
        <p className="text-gray-400 text-sm mt-2 max-w-2xl">
          The Master Theorem partitions all divide-and-conquer recurrences into three distinct structural machines. Let’s examine how their trees physically differ.
        </p>
      </div>

      {/* Tab Selector Controls */}
      <div className="w-full max-w-5xl mx-auto flex gap-2 border-b border-gray-800 pb-px mt-6 mb-4 z-10">
        {(Object.keys(casesData) as MasterTheoremCase[]).map((key) => {
          const item = casesData[key];
          const isSelected = key === activeCase;
          
          return (
            <button
              key={key}
              onClick={() => setActiveCase(key)}
              className={`flex-1 md:flex-initial px-5 py-3 text-xs md:text-sm font-display font-bold uppercase tracking-wider relative transition-all border-b-2 ${
                isSelected 
                  ? 'text-parchment border-current'
                  : 'text-gray-500 border-transparent hover:text-gray-300'
              }`}
              style={{
                color: isSelected ? item.accentHex : undefined
              }}
            >
              {key === 'case1' && 'Case 1'}
              {key === 'case2' && 'Case 2'}
              {key === 'case3' && 'Case 3'}
            </button>
          );
        })}
      </div>

      {/* Main Row layout */}
      <div className="flex-1 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-4 z-10">
        
        {/* Left column: Recolored Loom Component (7 columns) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
            >
              <TheLoom
                a={currentCase.a}
                b={currentCase.b}
                f_n={currentCase.f_n}
                caseType={currentCase.color}
                activeLevel={3} // show full depth to showcase visual differences
                className="w-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right column: Explanations and Formula details (5 columns) */}
        <div className="lg:col-span-5 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Case name header */}
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block">
                  {currentCase.subtitle}
                </span>
                <h3 className="font-display font-bold text-xl md:text-2xl text-parchment leading-tight mt-1">
                  {currentCase.name}
                </h3>
              </div>

              {/* Narrative description */}
              <p className="text-xs text-gray-400 leading-relaxed">
                {currentCase.narrative}
              </p>

              {/* Real world pairing card */}
              <div className="bg-graphite-panel border border-gray-800 p-4 rounded-xl flex gap-3.5 items-start">
                <div className="p-2 rounded-lg bg-stage-black border border-gray-800 flex-shrink-0">
                  <Target className="w-5 h-5" style={{ color: currentCase.accentHex }} />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500">REAL-WORLD PAIRING</span>
                  <h4 className="font-display font-semibold text-sm text-parchment mb-1">
                    {currentCase.realWorldPairing}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {currentCase.pairingDesc}
                  </p>
                </div>
              </div>

              {/* Resulting complexity block */}
              <div className="space-y-2 pt-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block">
                  Complexity Solution Bound
                </span>
                <div className="flex flex-col sm:flex-row items-center gap-3 bg-stage-black/60 border border-gray-800 p-3 rounded-xl">
                  {/* The exact equation chip */}
                  <div 
                    className="font-mono text-base md:text-lg font-bold px-3 py-1.5 rounded-lg border flex-shrink-0 select-all"
                    style={{ 
                      color: currentCase.accentHex, 
                      backgroundColor: `${currentCase.accentHex}0f`,
                      borderColor: `${currentCase.accentHex}2b`
                    }}
                  >
                    {currentCase.equationChip}
                  </div>
                  {/* Beside it: one line plain-English caption */}
                  <p className="text-xs text-gray-400 text-center sm:text-left font-sans">
                    {currentCase.translation}
                  </p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Bottom controls */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900 flex justify-between items-center max-w-5xl mx-auto">
        <span className="text-xs text-gray-500 font-mono">case-archetypes v1.0</span>
        <button
          onClick={onComplete}
          className="px-6 py-2.5 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-merge/10"
        >
          Open the Calculator Sandbox <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}
