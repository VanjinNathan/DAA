/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, RotateCcw, Sparkles } from 'lucide-react';

interface Scene1HookProps {
  onComplete: () => void;
}

// Generate deterministic coordinates for 64 candies arranged in an organic pile
const generateCandies = () => {
  const list = [];
  for (let i = 0; i < 64; i++) {
    // Generate some deterministic spiral offset to make the pile look natural
    const angle = i * 2.39996; // Golden angle
    const radius = Math.sqrt(i) * 12; // Spiral distribution
    list.push({
      id: i,
      offsetX: Math.cos(angle) * radius,
      offsetY: Math.sin(angle) * radius,
    });
  }
  return list;
};

const CANDIES = generateCandies();

export default function Scene1Hook({ onComplete }: Scene1HookProps) {
  const [level, setLevel] = useState(0); // 0 (one pile of 64) to 6 (64 piles of 1)
  const pileCount = Math.pow(2, level);
  const sizeOfPile = 64 / pileCount;

  const handleSplit = () => {
    if (level < 6) {
      setLevel((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setLevel(0);
  };

  // Compute position (x, y) in percentage for candy `id` at split `level`
  const getCandyPosition = (id: number) => {
    // Find which pile this candy belongs to
    const pileIndex = Math.floor(id / sizeOfPile);
    // Find index of this candy within its pile
    const indexInPile = id % sizeOfPile;

    // Arrange piles on a grid or a line depending on the level
    let px = 50;
    let py = 50;

    if (level === 0) {
      // Single pile at center
      px = 50;
      py = 50;
    } else if (level === 1) {
      // 2 piles side by side
      px = pileIndex === 0 ? 30 : 70;
      py = 50;
    } else if (level === 2) {
      // 4 piles
      const xs = [18, 39, 61, 82];
      px = xs[pileIndex];
      py = 50;
    } else if (level === 3) {
      // 8 piles in a 4x2 grid
      const col = pileIndex % 4;
      const row = Math.floor(pileIndex / 4);
      px = 20 + col * 20;
      py = 35 + row * 30;
    } else if (level === 4) {
      // 16 piles in a 4x4 grid
      const col = pileIndex % 4;
      const row = Math.floor(pileIndex / 4);
      px = 15 + col * 23;
      py = 20 + row * 20;
    } else if (level === 5) {
      // 32 piles in an 8x4 grid
      const col = pileIndex % 8;
      const row = Math.floor(pileIndex / 8);
      px = 10 + col * 11.4;
      py = 18 + row * 22;
    } else {
      // 64 piles in an 8x8 grid (each candy is its own pile!)
      const col = id % 8;
      const row = Math.floor(id / 8);
      px = 8 + col * 12;
      py = 10 + row * 11.5;
    }

    // Add small organic jitter that decreases as the piles shrink (so single candies sit in clean grids)
    const jitterFactor = level === 6 ? 0 : Math.max(1, 4 - level);
    const candy = CANDIES[id];
    
    // Convert offsets into responsive coordinate adjustments
    const rx = px + (candy.offsetX * jitterFactor) / 30;
    const ry = py + (candy.offsetY * jitterFactor) / 30;

    return { x: rx, y: ry };
  };

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 relative overflow-hidden bg-stage-black text-parchment">
      
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-split/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-merge/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-4xl mx-auto flex justify-between items-center z-10">
        <span className="font-display font-bold text-xs uppercase tracking-widest text-amber-split flex items-center gap-2">
          <Sparkles className="w-4 h-4 animate-pulse" /> Scene 1 — The Hook
        </span>
        <span className="font-mono text-xs text-gray-500">64 Candy Drops</span>
      </div>

      {/* Main Interactive Stage */}
      <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col justify-center items-center my-6 z-10">
        
        {/* Stage Card */}
        <div className="w-full aspect-[16/9] max-h-[480px] bg-graphite-panel border border-gray-800 rounded-3xl relative overflow-hidden shadow-3xl p-6 flex flex-col justify-between">
          
          {/* Headline overlay */}
          <div className="text-center md:text-left">
            <h1 className="font-display font-bold text-2xl md:text-4xl text-parchment tracking-tight leading-none mb-2">
              You don't need to count one by one.
            </h1>
            <p className="text-sm text-gray-400 max-w-md">
              How quickly can you count a heap of 64 candies? Standard counting is tedious. But what if we divide the work?
            </p>
          </div>

          {/* Interactive Candy Canvas */}
          <div className="flex-1 w-full relative min-h-[220px]">
            {CANDIES.map((candy) => {
              const { x, y } = getCandyPosition(candy.id);
              // Color changes subtly as split progresses to show splitting energy
              const candyColor = level === 0 
                ? 'bg-amber-split shadow-amber-split/50' 
                : level === 6 
                  ? 'bg-cyan-merge shadow-cyan-merge/50' 
                  : 'bg-balanced-violet shadow-balanced-violet/50';

              return (
                <motion.div
                  key={candy.id}
                  layout
                  transition={{
                    type: 'spring',
                    damping: 18 + (candy.id % 4), // slightly staggered feel
                    stiffness: 100 + (candy.id % 10),
                  }}
                  className={`absolute w-3.5 h-3.5 md:w-4.5 md:h-4.5 rounded-full shadow-lg ${candyColor}`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {/* Subtle inner reflection for realistic 3D sphere look */}
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white/40" />
                </motion.div>
              );
            })}
          </div>

          {/* Current pile size display */}
          <div className="flex justify-between items-end border-t border-gray-800/60 pt-4 mt-2">
            <div>
              <span className="text-[10px] text-gray-500 font-display uppercase tracking-wider block">Piles & Size</span>
              <div className="font-mono text-sm">
                <span className="text-amber-split font-bold">{pileCount}</span> piles × <span className="text-cyan-merge font-bold">{sizeOfPile}</span> candy
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleReset}
                disabled={level === 0}
                className="p-2.5 rounded-xl border border-gray-800 bg-stage-black text-gray-400 hover:text-parchment hover:border-gray-700 transition-all disabled:opacity-30 disabled:pointer-events-none"
                aria-label="Reset split progress"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {level < 6 ? (
                <button
                  onClick={handleSplit}
                  className="px-5 py-2.5 rounded-xl bg-amber-split hover:bg-amber-split/90 text-stage-black font-semibold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-amber-split/20"
                >
                  Split it <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <motion.button
                  onClick={onComplete}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-6 py-2.5 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-merge/20"
                >
                  Unveil the Machine <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </div>

        </div>

        {/* Informative text below */}
        <div className="mt-6 text-center max-w-xl">
          {level === 0 && (
            <p className="text-sm text-gray-500 animate-pulse">
              Click <strong className="text-amber-split font-semibold">Split it</strong> to divide this single problem in half.
            </p>
          )}
          {level > 0 && level < 6 && (
            <p className="text-sm text-gray-400">
              Notice how the piles organize. Instead of counting one giant pile of 64, we can keep splitting them into manageable units.
            </p>
          )}
          {level === 6 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2 bg-cyan-merge/5 border border-cyan-merge/20 p-4 rounded-2xl"
            >
              <p className="text-sm text-cyan-merge font-medium">
                "You just did a divide-and-conquer algorithm. Let's see the machine underneath it."
              </p>
            </motion.div>
          )}
        </div>

      </div>

      {/* Bottom Scroll/CTA */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900">
        <button
          onClick={onComplete}
          className="text-xs uppercase tracking-widest text-gray-500 hover:text-parchment font-display font-bold flex items-center gap-2 mx-auto transition-all"
        >
          Scroll Down to the Machine <ChevronRight className="w-4 h-4 rotate-90" />
        </button>
      </div>

    </section>
  );
}
