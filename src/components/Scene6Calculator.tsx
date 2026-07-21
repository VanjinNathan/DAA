/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, HelpCircle, Info, Calculator, Equal } from 'lucide-react';
import TheLoom from './TheLoom';
import { FnPreset, MasterTheoremCase } from '../types';

interface Scene6CalculatorProps {
  onComplete: () => void;
}

export default function Scene6Calculator({ onComplete }: Scene6CalculatorProps) {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(2);
  const [f_n, setFn] = useState<FnPreset>('linear');

  // Math engine
  const calcData = useMemo(() => {
    const cCrit = Math.log(a) / Math.log(b);
    
    // Determine d (exponent of polynomial part of f(n)) and k (log exponent)
    let d = 0;
    let k = 0;
    let fnDisplay = '1';
    let fnComplexDisplay = 'Θ(1)';
    
    if (f_n === 'constant') {
      d = 0;
      k = 0;
      fnDisplay = '1';
      fnComplexDisplay = '1';
    } else if (f_n === 'linear') {
      d = 1;
      k = 0;
      fnDisplay = 'n';
      fnComplexDisplay = 'n';
    } else if (f_n === 'n_log_n') {
      d = 1;
      k = 1;
      fnDisplay = 'n log n';
      fnComplexDisplay = 'n log n';
    } else if (f_n === 'quadratic') {
      d = 2;
      k = 0;
      fnDisplay = 'n²';
      fnComplexDisplay = 'n²';
    }

    // Float comparison tolerance
    const tolerance = 0.01;
    let appliedCase: MasterTheoremCase = 'case1';
    let thetaBound = '';
    let explanation = '';

    const formattedCCrit = Math.abs(cCrit - Math.round(cCrit)) < 0.01 
      ? Math.round(cCrit).toString() 
      : cCrit.toFixed(2);

    if (cCrit > d + tolerance) {
      // Case 1: Leaves grow faster than glue
      appliedCase = 'case1';
      thetaBound = `Θ(n<sup>${formattedCCrit}</sup>)`;
      explanation = `The leaf count grows faster than the merge cost (n^${formattedCCrit} > ${fnDisplay}). The work is concentrated entirely at the base cases.`;
    } else if (Math.abs(cCrit - d) <= tolerance) {
      // Case 2: Perfect balance
      appliedCase = 'case2';
      const logPower = k + 1;
      const logPowerStr = logPower === 1 ? 'log n' : `log<sup>${logPower}</sup> n`;
      
      if (d === 0) {
        thetaBound = `Θ(${logPowerStr})`;
      } else if (d === 1) {
        thetaBound = `Θ(n ${logPowerStr})`;
      } else {
        thetaBound = `Θ(n<sup>${d}</sup> ${logPowerStr})`;
      }
      
      explanation = `The leaf growth and the merge work are in perfect harmony (n^${formattedCCrit} ≈ ${fnDisplay}). Every level of the tree costs the same.`;
    } else {
      // Case 3: Merge work grows faster than leaves
      appliedCase = 'case3';
      thetaBound = `Θ(${fnDisplay})`;
      explanation = `The merge work at the top level is exceptionally expensive (${fnDisplay} > n^${formattedCCrit}). The top level dictates the final complexity.`;
    }

    return {
      cCrit,
      formattedCCrit,
      appliedCase,
      thetaBound,
      explanation,
      fnDisplay,
      fnComplexDisplay,
    };
  }, [a, b, f_n]);

  // Color mapping based on live active case
  const accentColors = {
    case1: {
      hex: '#4CC9F0',
      bg: 'bg-cyan-merge/10 border-cyan-merge/30 text-cyan-merge',
      btn: 'bg-cyan-merge text-stage-black shadow-cyan-merge/30 hover:bg-cyan-merge/90',
    },
    case2: {
      hex: '#B084F5',
      bg: 'bg-balanced-violet/10 border-balanced-violet/30 text-balanced-violet',
      btn: 'bg-balanced-violet text-stage-black shadow-balanced-violet/30 hover:bg-balanced-violet/90',
    },
    case3: {
      hex: '#FF6A3D',
      bg: 'bg-amber-split/10 border-amber-split/30 text-amber-split',
      btn: 'bg-amber-split text-stage-black shadow-amber-split/30 hover:bg-amber-split/90',
    },
  }[calcData.appliedCase];

  return (
    <section className="min-h-screen flex flex-col justify-between p-6 md:p-12 bg-stage-black text-parchment relative">
      
      {/* Dynamic glow */}
      <div 
        className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full filter blur-[120px] pointer-events-none transition-all duration-500" 
        style={{ backgroundColor: `${accentColors.hex}05` }}
      />

      {/* Top Header */}
      <div className="w-full max-w-5xl mx-auto z-10 text-center md:text-left">
        <span className="font-display font-bold text-xs uppercase tracking-widest text-cyan-merge flex items-center justify-center md:justify-start gap-2">
          <Calculator className="w-4 h-4" /> Scene 6 — Interactive Sandbox
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mt-1">
          The Classification Machine
        </h2>
        <p className="text-gray-400 text-sm mt-2 max-w-2xl">
          Input your own parameters below. Watch how changing the splitting rate or the glue cost physically reshapes the recursion tree and triggers different Master Theorem cases.
        </p>
      </div>

      {/* Interactive Layout: Sliders & Loom tree side-by-side (grid) */}
      <div className="flex-1 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-6 z-10">
        
        {/* Left column: Parameters Sliders (occupies 5 columns) */}
        <div className="lg:col-span-5 space-y-5">
          
          <div className="bg-graphite-panel border border-gray-800 p-5 rounded-2xl shadow-xl space-y-6">
            <h3 className="font-display font-semibold text-lg border-b border-gray-800 pb-2">
              Recurrence Parameters
            </h3>

            {/* Slider a */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="a-slider" className="text-xs uppercase font-mono tracking-wider text-gray-400">
                  Branching Factor (<code className="text-amber-split font-bold font-mono">a</code>)
                </label>
                <span className="font-mono text-sm bg-amber-split/10 text-amber-split px-2 py-0.5 rounded border border-amber-split/20">
                  {a} subproblems
                </span>
              </div>
              <input
                id="a-slider"
                type="range"
                min="1"
                max="12"
                step="1"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-amber-split focus:outline-none focus:ring-1 focus:ring-amber-split"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>1 (linear search)</span>
                <span>12</span>
              </div>
            </div>

            {/* Slider b */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="b-slider" className="text-xs uppercase font-mono tracking-wider text-gray-400">
                  Divide Factor (<code className="text-cyan-merge font-bold font-mono">b</code>)
                </label>
                <span className="font-mono text-sm bg-cyan-merge/10 text-cyan-merge px-2 py-0.5 rounded border border-cyan-merge/20">
                  size / {b}
                </span>
              </div>
              <input
                id="b-slider"
                type="range"
                min="1.5"
                max="8"
                step="0.5"
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-merge focus:outline-none focus:ring-1 focus:ring-cyan-merge"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>1.5 (tiny divide)</span>
                <span>8 (huge divide)</span>
              </div>
            </div>

            {/* Function preset selector */}
            <div className="space-y-3">
              <span className="text-xs uppercase font-mono tracking-wider text-gray-400 block">
                Glue Cost Function (<code className="text-balanced-violet font-bold font-mono">f(n)</code>)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(['constant', 'linear', 'n_log_n', 'quadratic'] as FnPreset[]).map((preset) => {
                  const labelMap = {
                    constant: 'Constant: 1',
                    linear: 'Linear: n',
                    n_log_n: 'N Log N: n log n',
                    quadratic: 'Quadratic: n²',
                  };
                  return (
                    <button
                      key={preset}
                      onClick={() => setFn(preset)}
                      className={`py-2 px-3 rounded-xl text-xs font-mono border transition-all ${
                        f_n === preset
                          ? 'bg-balanced-violet text-stage-black border-balanced-violet font-semibold'
                          : 'bg-stage-black/50 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-parchment'
                      }`}
                    >
                      {labelMap[preset]}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Quick analysis output */}
          <div className="bg-graphite-panel border border-gray-800 p-5 rounded-2xl shadow-xl space-y-3">
            <h4 className="font-display font-semibold text-sm text-gray-400 uppercase tracking-wider">
              Mathematical Matchup
            </h4>
            
            <div className="flex items-center justify-between text-xs font-mono bg-stage-black/50 p-2.5 rounded-xl border border-gray-800">
              <span className="text-gray-500">Critical Leaf Work (n<sup>log<sub>b</sub>a</sup>):</span>
              <span className="text-cyan-merge font-bold">
                n<sup>{calcData.formattedCCrit}</sup>
              </span>
            </div>

            <div className="flex items-center justify-between text-xs font-mono bg-stage-black/50 p-2.5 rounded-xl border border-gray-800">
              <span className="text-gray-500">Root Glue Cost (f(n)):</span>
              <span className="text-balanced-violet font-bold">
                {calcData.fnDisplay}
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed pt-1">
              <strong className="text-parchment">Classification:</strong> {calcData.explanation}
            </p>
          </div>

        </div>

        {/* Right column: Loom dynamic tree display (occupies 7 columns) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          <TheLoom
            a={a}
            b={b}
            f_n={f_n}
            caseType={calcData.appliedCase}
            activeLevel={3}
            className="w-full"
          />

          {/* Final pay-off Θ equation chip container */}
          <div className="w-full mt-4 bg-graphite-panel border border-gray-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500 block">
                RESULTING ASYMPTOTIC BOUND
              </span>
              <span className="text-xs text-gray-400">
                Calculated solution for the input recurrence.
              </span>
            </div>

            {/* Huge Equation Chip */}
            <div className="flex items-center gap-3">
              <div 
                className="font-mono text-xl md:text-2xl font-extrabold px-4 py-2 rounded-xl border select-all shadow-md flex items-center justify-center min-w-[120px]"
                style={{ 
                  color: accentColors.hex, 
                  backgroundColor: `${accentColors.hex}0f`,
                  borderColor: `${accentColors.hex}2b`
                }}
                dangerouslySetInnerHTML={{ __html: calcData.thetaBound }}
              />
            </div>
          </div>

        </div>

      </div>

      {/* Bottom controls */}
      <div className="w-full text-center z-10 pt-4 border-t border-gray-900 flex justify-between items-center max-w-5xl mx-auto">
        <span className="text-xs text-gray-500 font-mono">recurrence-sandbox v1.2</span>
        <button
          onClick={onComplete}
          className="px-6 py-2.5 rounded-xl bg-cyan-merge hover:bg-cyan-merge/90 text-stage-black font-bold font-display flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-merge/10"
        >
          Test Your Mastery <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}
