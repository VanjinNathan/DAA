/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Sparkles, BookOpen, Navigation, ArrowUpCircle } from 'lucide-react';

import Scene1Hook from './components/Scene1Hook';
import Scene2Motif from './components/Scene2Motif';
import Scene3Build from './components/Scene3Build';
import Scene4Motivation from './components/Scene4Motivation';
import Scene5Cases from './components/Scene5Cases';
import Scene6Calculator from './components/Scene6Calculator';
import Scene7Recap from './components/Scene7Recap';

export default function App() {
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const scene4Ref = useRef<HTMLDivElement>(null);
  const scene5Ref = useRef<HTMLDivElement>(null);
  const scene6Ref = useRef<HTMLDivElement>(null);
  const scene7Ref = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState(0);

  const scrollRefMap = [
    { label: 'Hook', ref: scene1Ref, desc: 'Introductory splitting candy' },
    { label: 'Four Actions', ref: scene2Ref, desc: 'Divide-and-conquer skeleton' },
    { label: 'Build Tree', ref: scene3Ref, desc: 'Grow T(n) = 2T(n/2) + n' },
    { label: 'Motivation', ref: scene4Ref, desc: 'Leaf growth vs. glue work' },
    { label: 'Three Cases', ref: scene5Ref, desc: 'Structure of the cases' },
    { label: 'Sandbox', ref: scene6Ref, desc: 'Classification calculator' },
    { label: 'Mastery Game', ref: scene7Ref, desc: 'Recap classification challenge' },
  ];

  const scrollToSection = (index: number) => {
    const targetRef = scrollRefMap[index]?.ref;
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(index);
    }
  };

  // Listen to scrolls and update side navigation dot highlights
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = 0; i < scrollRefMap.length; i++) {
        const refElement = scrollRefMap[i].ref.current;
        if (refElement) {
          const top = refElement.offsetTop;
          const bottom = top + refElement.offsetHeight;

          if (scrollPosition >= top && scrollPosition < bottom) {
            setActiveSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative bg-stage-black min-h-screen text-parchment selection:bg-amber-split selection:text-stage-black scroll-smooth">
      
      {/* Dynamic top progress line */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-800 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-split via-balanced-violet to-cyan-merge"
          style={{
            width: `${((activeSection + 1) / scrollRefMap.length) * 100}%`,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Sticky Global Top Header */}
      <header className="fixed top-1 left-0 right-0 z-40 bg-stage-black/85 backdrop-blur-md border-b border-gray-900/60 px-6 py-3.5 flex justify-between items-center max-w-7xl mx-auto rounded-b-2xl shadow-lg">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-split animate-pulse" />
          <span className="font-display font-black text-sm tracking-wide uppercase text-parchment">
            The Splitting <span className="text-amber-split">Machine</span>
          </span>
        </div>

        {/* Horizontal Navigation on Desktop */}
        <nav className="hidden md:flex gap-1.5 items-center">
          {scrollRefMap.map((item, idx) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(idx)}
              className={`px-3 py-1.5 text-xs font-display font-bold uppercase tracking-wider rounded-lg transition-all ${
                activeSection === idx
                  ? 'bg-amber-split/10 text-amber-split border border-amber-split/30 shadow-md'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900 border border-transparent'
              }`}
            >
              {idx + 1}. {item.label}
            </button>
          ))}
        </nav>

        {/* Current status tag */}
        <div className="bg-graphite-panel border border-gray-800 px-2.5 py-1 rounded-md text-[10px] font-mono text-gray-400">
          Scene {activeSection + 1} / 7
        </div>
      </header>

      {/* Floating Side Indicators (Dots) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 bg-graphite-panel/60 border border-gray-800/80 px-2.5 py-4 rounded-full backdrop-blur-md shadow-xl">
        {scrollRefMap.map((item, idx) => (
          <button
            key={item.label}
            onClick={() => scrollToSection(idx)}
            className="group relative flex items-center justify-center cursor-pointer"
            aria-label={`Jump to scene: ${item.label}`}
          >
            {/* Tooltip on hover */}
            <span className="absolute right-8 bg-graphite-panel border border-gray-800 text-parchment text-[10px] font-display font-semibold uppercase tracking-wider px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap">
              {idx + 1}. {item.label}
            </span>

            {/* Glowing Dot */}
            <span
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeSection === idx
                  ? 'scale-125 bg-amber-split shadow-lg shadow-amber-split/50'
                  : 'bg-gray-700 hover:bg-gray-500'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Floating Scroll to Top Button */}
      {activeSection > 0 && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => scrollToSection(0)}
          className="fixed bottom-6 right-6 z-40 bg-graphite-panel hover:bg-gray-900 border border-gray-800 text-gray-400 hover:text-parchment p-2.5 rounded-full shadow-2xl transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUpCircle className="w-5 h-5" />
        </motion.button>
      )}

      {/* Render All Scenes in Stack Order */}
      <main className="pt-14 overflow-hidden">
        
        {/* Scene 1 — The Hook */}
        <div ref={scene1Ref} id="scene-1" className="scroll-mt-14">
          <Scene1Hook onComplete={() => scrollToSection(1)} />
        </div>

        {/* Scene 2 — Problem -> Split -> Solve -> Glue */}
        <div ref={scene2Ref} id="scene-2" className="scroll-mt-14">
          <Scene2Motif onComplete={() => scrollToSection(2)} />
        </div>

        {/* Scene 3 — Build the Tree */}
        <div ref={scene3Ref} id="scene-3" className="scroll-mt-14">
          <Scene3Build onComplete={() => scrollToSection(3)} />
        </div>

        {/* Scene 4 — Why we even need this */}
        <div ref={scene4Ref} id="scene-4" className="scroll-mt-14">
          <Scene4Motivation onComplete={() => scrollToSection(4)} />
        </div>

        {/* Scene 5 — The Three Cases */}
        <div ref={scene5Ref} id="scene-5" className="scroll-mt-14">
          <Scene5Cases onComplete={() => scrollToSection(5)} />
        </div>

        {/* Scene 6 — The Calculator */}
        <div ref={scene6Ref} id="scene-6" className="scroll-mt-14">
          <Scene6Calculator onComplete={() => scrollToSection(6)} />
        </div>

        {/* Scene 7 — Recap Game */}
        <div ref={scene7Ref} id="scene-7" className="scroll-mt-14">
          <Scene7Recap onResetAll={() => scrollToSection(0)} />
        </div>

      </main>

      {/* Global Simple Footer */}
      <footer className="bg-stage-black/90 border-t border-gray-900 text-center py-8 px-6 text-xs text-gray-600 font-mono flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
        <div>
          The Splitting Machine • Master Theorem Interactive Guide
        </div>
        <div className="mt-2 md:mt-0 text-gray-700">
          Designed with Inter, Space Grotesk & JetBrains Mono • React + Tailwind + Motion
        </div>
      </footer>

    </div>
  );
}
