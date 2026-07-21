/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Scale } from 'lucide-react';

interface Scene4MotivationProps {
  onComplete: () => void;
}

export default function Scene4Motivation({ onComplete }: Scene4MotivationProps) {
  const [selectedRival, setSelectedRival] = useState<'leaves' | 'glue' | 'balanced' | null>(null);

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 bg-stage-black text-parchment relative">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-split/5 rounded-full filter blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-4xl mx-auto z-10">
        <span className="font-display font-bold text-xs uppercase tracking-widest text-amber-split flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Scene 4 — The Honest Motivation
        </span>
      </div>

      {/* Core Educational Storytelling */}
      <div className="flex-1 w-full max-w-3xl mx-auto flex flex-col justify-center my-6 z-10">
        <div className="space-y-6">
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight leading-tight">
            The Shortcut in the Chaos
          </h2>
          
          <div className="text-gray-400 text-sm md:text-base leading-relaxed space-y-4">
            <p>
              If you had to analyze every algorithm by hand, you would draw the recursion tree, compute the work at level 1, level 2, level 3... and write a massive, complex mathematical summation.
            </p>
            <p>
              Then, you would use advanced calculus and mathematical induction to solve the sum. <strong className="text-parchment">No one wants to do that on a Monday.</strong>
            </p>
            <p>
              The <strong className="text-amber-split font-semibold">Master Theorem</strong> is the ultimate cheat code. It proves that you don't need to add up all those levels one by one. You only need to run a simple, two-competitor race:
            </p>
          </div>

          {/* The Race Visualizer Panel */}
          <div className="bg-graphite-panel border border-gray-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="text-center mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">The Ultimate Race</span>
              <h3 className="font-display font-bold text-lg text-parchment mt-0.5">Who Wins the Complexity Battle?</h3>
            </div>

            {/* Large Equation Battleground */}
            <div className="flex flex-col md:flex-row items-center justify-around gap-6 py-4 border-y border-gray-800/80 my-4">
              
              {/* Rival 1: Leaf Work */}
              <motion.button
                onClick={() => setSelectedRival('leaves')}
                whileHover={{ scale: 1.02 }}
                className={`flex-1 p-4 rounded-xl border transition-all text-center ${
                  selectedRival === 'leaves' 
                    ? 'border-cyan-merge bg-cyan-merge/5 text-cyan-merge shadow-lg shadow-cyan-merge/10' 
                    : 'border-gray-800 bg-stage-black/50 hover:border-gray-700 text-gray-400'
                }`}
              >
                <div className="font-display font-bold text-xs uppercase tracking-wider mb-2">Leaf Growth Work</div>
                <div className="font-mono text-2xl font-extrabold text-cyan-merge mb-1">
                  n<sup>log<sub>b</sub>a</sup>
                </div>
                <div className="text-[10px] text-gray-500 font-sans">The cost of splitting into tiny pieces</div>
              </motion.button>

              {/* VS Divider */}
              <div className="font-display font-black text-lg text-gray-700 select-none px-4">
                {selectedRival === 'balanced' ? (
                  <Scale className="w-8 h-8 text-balanced-violet animate-pulse" />
                ) : (
                  'VS'
                )}
              </div>

              {/* Rival 2: Glue Work */}
              <motion.button
                onClick={() => setSelectedRival('glue')}
                whileHover={{ scale: 1.02 }}
                className={`flex-1 p-4 rounded-xl border transition-all text-center ${
                  selectedRival === 'glue' 
                    ? 'border-amber-split bg-amber-split/5 text-amber-split shadow-lg shadow-amber-split/10' 
                    : 'border-gray-800 bg-stage-black/50 hover:border-gray-700 text-gray-400'
                }`}
              >
                <div className="font-display font-bold text-xs uppercase tracking-wider mb-2">Root Glue Work</div>
                <div className="font-mono text-2xl font-extrabold text-amber-split mb-1">
                  f(n)
                </div>
                <div className="text-[10px] text-gray-500 font-sans">The cost of merging the pieces back</div>
              </motion.button>

            </div>

            {/* Quick Helper Tabs to show balanced case */}
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setSelectedRival('balanced')}
                className={`px-4 py-2 rounded-xl text-xs font-display font-medium border transition-all ${
                  selectedRival === 'balanced'
                    ? 'bg-balanced-violet text-stage-black border-balanced-violet'
                    : 'bg-stage-black text-gray-400 border-gray-800 hover:border-gray-700'
                }`}
              >
                What if they are equal?
              </button>
            </div>

            {/* Race Result text output */}
            <div className="h-20 mt-4 flex items-center justify-center bg-stage-black/50 rounded-xl px-4 text-center border border-gray-800/40">
              <p className="text-xs text-gray-300 max-w-xl">
                {!selectedRival && (
                  <span className="text-gray-500 animate-pulse">
                    Click either competitor or the equal button above to preview who wins and how the shortcut solves it.
                  </span>
                )}
                {selectedRival === 'leaves' && (
                  <span>
                    <strong className="text-cyan-merge font-semibold">Leaves Win:</strong> There are so many subproblems that their base cases dominate. The glue cost $f(n)$ is negligible. Overall work is simply the leaf count: <code className="text-cyan-merge font-mono text-xs bg-cyan-merge/5 px-1.5 py-0.5 rounded">Θ(n<sup>log<sub>b</sub>a</sup>)</code>.
                  </span>
                )}
                {selectedRival === 'glue' && (
                  <span>
                    <strong className="text-amber-split font-semibold">Glue Wins:</strong> The merge overhead at the root is so expensive that splitting costs are completely overshadowed. Overall work is simply the root cost: <code className="text-amber-split font-mono text-xs bg-amber-split/5 px-1.5 py-0.5 rounded">Θ(f(n))</code>.
                  </span>
                )}
                {selectedRival === 'balanced' && (
                  <span>
                    <strong className="text-balanced-violet font-semibold">A Perfect Tie:</strong> Work is divided equally at every single depth of the tree. To get the total, you multiply one level's cost by the tree's height (<code className="text-balanced-violet font-mono text-xs bg-balanced-violet/5 px-1 rounded">log n</code>). Result: <code className="text-balanced-violet font-mono text-xs bg-balanced-violet/5 px-1.5 py-0.5 rounded">Θ(f(n) log n)</code>.
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900 flex justify-between items-center max-w-4xl mx-auto">
        <span className="text-xs text-gray-500 font-mono">motivation-rivalry v1.0</span>
        <button
          onClick={onComplete}
          className="px-6 py-2.5 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-merge/10"
        >
          See the Three Real Machines <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}
