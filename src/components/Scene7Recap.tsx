/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RotateCcw, Check, X, ShieldAlert, Award, AlertCircle } from 'lucide-react';
import { RecapCard, MasterTheoremCase } from '../types';

interface Scene7RecapProps {
  onResetAll: () => void;
}

const RECAP_CARDS: RecapCard[] = [
  {
    id: 'bin-search',
    name: 'Binary Search',
    description: 'Halving the search space in a sorted array at constant merge cost.',
    recurrence: 'T(n) = T(n/2) + 1',
    caseType: 'case1',
    why: 'Because the merge work is zero, the complexity is concentrated strictly at the leaves (the base case).',
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    description: 'Splitting into halves, sorting, and merging linearly.',
    recurrence: 'T(n) = 2T(n/2) + n',
    caseType: 'case2',
    why: 'The splitting work matches the merging work at every depth of the tree, creating perfect balance.',
  },
  {
    id: 'strassen-merge',
    name: 'Matrix Combine Step',
    description: 'Combining sub-matrices using expensive quadratic addition.',
    recurrence: 'T(n) = 2T(n/2) + n²',
    caseType: 'case3',
    why: 'The quadratic merging cost at the root completely dominates the linear leaf growth.',
  },
  {
    id: 'tree-max',
    name: 'Binary Tree Traversal',
    description: 'Visiting all nodes in a binary tree to find the maximum element.',
    recurrence: 'T(n) = 2T(n/2) + 1',
    caseType: 'case1',
    why: 'With constant overhead at each node, the total work scales exponentially down to the leaf nodes.',
  },
  {
    id: 'fft-split',
    name: 'Fast Fourier Transform',
    description: 'Computing DFT in log-linear divide-and-conquer steps.',
    recurrence: 'T(n) = 2T(n/2) + n log n',
    caseType: 'case2',
    why: 'The work is balanced across all levels of the tree, resulting in a log-squared factor.',
  },
  {
    id: 'matrix-add-route',
    name: 'Large Matrix Route & Add',
    description: 'Aggregating matrix paths with heavy polynomial cost.',
    recurrence: 'T(n) = 3T(n/3) + n²',
    caseType: 'case3',
    why: 'The quadratic aggregation cost at the top is far heavier than the linear branching factor.',
  }
];

export default function Scene7Recap({ onResetAll }: Scene7RecapProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [classifiedCards, setClassifiedCards] = useState<Record<string, { correct: boolean; attempted: MasterTheoremCase }>>({});
  const [showExplanation, setShowExplanation] = useState<string | null>(null);
  const [errorShake, setErrorShake] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentCard = RECAP_CARDS[currentCardIndex];

  const handleClassify = (bucket: MasterTheoremCase) => {
    const isCorrect = currentCard.caseType === bucket;
    
    // Record attempt
    setClassifiedCards((prev) => ({
      ...prev,
      [currentCard.id]: { correct: isCorrect, attempted: bucket }
    }));

    if (isCorrect) {
      setShowExplanation(currentCard.why);
      // Let user read the "why" tooltip briefly before moving or finishing
    } else {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
    }
  };

  const handleNext = () => {
    setShowExplanation(null);
    if (currentCardIndex < RECAP_CARDS.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setIsGameOver(true);
    }
  };

  const handleResetGame = () => {
    setCurrentCardIndex(0);
    setClassifiedCards({});
    setShowExplanation(null);
    setIsGameOver(false);
  };

  const correctCount = Object.keys(classifiedCards).filter((key) => classifiedCards[key].correct).length;

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 bg-stage-black text-parchment relative">
      
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-merge/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-split/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-4xl mx-auto z-10 text-center md:text-left flex justify-between items-center">
        <div>
          <span className="font-display font-bold text-xs uppercase tracking-widest text-cyan-merge flex items-center justify-center md:justify-start gap-2">
            <Sparkles className="w-4 h-4 animate-pulse" /> Scene 7 — Recap & Mastery
          </span>
          <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight mt-1">
            Prove Your Mastery
          </h2>
        </div>
        
        {!isGameOver && (
          <div className="bg-graphite-panel border border-gray-800 rounded-xl px-3.5 py-1.5 font-mono text-xs text-gray-400">
            Progress: <span className="text-cyan-merge font-bold">{currentCardIndex + 1}</span> / {RECAP_CARDS.length}
          </div>
        )}
      </div>

      {/* Main Game Arena */}
      <div className="flex-1 w-full max-w-3xl mx-auto flex flex-col justify-center my-6 z-10">
        
        <AnimatePresence mode="wait">
          {!isGameOver ? (
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              
              {/* The Active Algorithm Card */}
              <motion.div
                animate={errorShake ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
                transition={{ duration: 0.4 }}
                className={`bg-graphite-panel border-2 p-6 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col justify-between aspect-[16/10] max-h-[340px] transition-all duration-300 ${
                  showExplanation 
                    ? 'border-green-500 shadow-green-500/10' 
                    : classifiedCards[currentCard.id]?.correct === false
                      ? 'border-red-500 shadow-red-500/10'
                      : 'border-gray-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
                      Algorithm Card
                    </span>
                    
                    {/* Status badge */}
                    {showExplanation ? (
                      <span className="text-[10px] font-display font-bold uppercase tracking-wider text-green-500 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" /> Correct
                      </span>
                    ) : classifiedCards[currentCard.id]?.correct === false ? (
                      <span className="text-[10px] font-display font-bold uppercase tracking-wider text-red-500 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <X className="w-3 h-3" /> Try Again
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-display font-bold text-xl md:text-2xl text-parchment mb-2">
                    {currentCard.name}
                  </h3>
                  <p className="text-xs text-gray-400 max-w-md leading-relaxed mb-4">
                    {currentCard.description}
                  </p>
                </div>

                {/* Recurrence Equation chip */}
                <div className="bg-stage-black border border-gray-800 px-4 py-3 rounded-2xl inline-flex self-start items-center gap-2">
                  <span className="text-[10px] uppercase font-mono text-gray-500">Recurrence:</span>
                  <code className="font-mono text-sm font-bold text-balanced-violet">{currentCard.recurrence}</code>
                </div>

                {/* Explanatory Why Tooltip when correct */}
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 bg-green-500/5 border border-green-500/20 p-3.5 rounded-xl flex gap-2.5 items-start"
                    >
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-green-400 font-sans leading-relaxed">
                        {showExplanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Three Target Buckets to select */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Case 1 Bucket */}
                <button
                  disabled={!!showExplanation}
                  onClick={() => handleClassify('case1')}
                  className={`p-4 rounded-2xl border-2 text-center transition-all ${
                    showExplanation 
                      ? 'opacity-40 border-gray-900 bg-transparent' 
                      : 'border-cyan-merge/30 bg-cyan-merge/5 hover:border-cyan-merge hover:bg-cyan-merge/10 text-cyan-merge cursor-pointer'
                  }`}
                >
                  <div className="font-display font-bold text-xs uppercase tracking-widest mb-1">Case 1</div>
                  <div className="font-sans text-xs font-semibold text-gray-400">Leaf-Heavy</div>
                </button>

                {/* Case 2 Bucket */}
                <button
                  disabled={!!showExplanation}
                  onClick={() => handleClassify('case2')}
                  className={`p-4 rounded-2xl border-2 text-center transition-all ${
                    showExplanation 
                      ? 'opacity-40 border-gray-900 bg-transparent' 
                      : 'border-balanced-violet/30 bg-balanced-violet/5 hover:border-balanced-violet hover:bg-balanced-violet/10 text-balanced-violet cursor-pointer'
                  }`}
                >
                  <div className="font-display font-bold text-xs uppercase tracking-widest mb-1">Case 2</div>
                  <div className="font-sans text-xs font-semibold text-gray-400">Balanced</div>
                </button>

                {/* Case 3 Bucket */}
                <button
                  disabled={!!showExplanation}
                  onClick={() => handleClassify('case3')}
                  className={`p-4 rounded-2xl border-2 text-center transition-all ${
                    showExplanation 
                      ? 'opacity-40 border-gray-900 bg-transparent' 
                      : 'border-amber-split/30 bg-amber-split/5 hover:border-amber-split hover:bg-amber-split/10 text-amber-split cursor-pointer'
                  }`}
                >
                  <div className="font-display font-bold text-xs uppercase tracking-widest mb-1">Case 3</div>
                  <div className="font-sans text-xs font-semibold text-gray-400">Root-Heavy</div>
                </button>

              </div>

              {/* Next Button appearing only when correct explanation is shown */}
              <div className="h-12 flex justify-center items-center">
                {showExplanation && (
                  <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-green-500/20"
                  >
                    Next Algorithm <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>

            </motion.div>
          ) : (
            // Game Over / Congratulations screen
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-graphite-panel border border-gray-800 p-8 rounded-3xl text-center space-y-6 shadow-3xl max-w-lg mx-auto"
            >
              <div className="w-16 h-16 bg-cyan-merge/10 border border-cyan-merge/30 rounded-full flex items-center justify-center mx-auto text-cyan-merge">
                <Award className="w-8 h-8 animate-bounce" />
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-merge font-bold block mb-1">
                  Mastery Achieved
                </span>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-parchment">
                  You Mastered the Theorem!
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed mt-2 max-w-sm mx-auto">
                  You successfully classified all {RECAP_CARDS.length} algorithm recurrences. You understand exactly how tree splitting and root merging compete.
                </p>
              </div>

              <div className="bg-stage-black/50 border border-gray-800/80 rounded-2xl p-4 inline-block font-mono text-sm text-gray-300">
                Score: <span className="text-green-500 font-bold">{correctCount}</span> / {RECAP_CARDS.length} correct
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleResetGame}
                  className="flex-1 py-3 rounded-xl border border-gray-800 bg-stage-black text-gray-400 hover:text-parchment font-display font-semibold transition-all flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" /> Try Game Again
                </button>
                <button
                  onClick={onResetAll}
                  className="flex-1 py-3 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display transition-all shadow-lg shadow-cyan-merge/20"
                >
                  Scroll to Top
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Bottom controls */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900 flex justify-between items-center max-w-4xl mx-auto">
        <span className="text-xs text-gray-500 font-mono">recap-challenge v1.0</span>
        <button
          onClick={onResetAll}
          className="text-xs uppercase tracking-widest text-gray-500 hover:text-parchment font-display font-bold flex items-center gap-1.5 transition-all"
        >
          <RotateCcw className="w-4 h-4" /> Start from Scene 1
        </button>
      </div>

    </section>
  );
}
