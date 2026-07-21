/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FnPreset, MasterTheoremCase } from '../types';

interface TheLoomProps {
  a: number; // branching factor
  b: number; // divide factor
  f_n: FnPreset;
  caseType: MasterTheoremCase | null;
  activeLevel: number; // 0 to 3
  highlightTerm?: 'T(n)' | 'a' | 'T(n/b)' | 'f(n)' | null;
  className?: string;
}

interface TreeNode {
  id: string;
  x: number;
  y: number;
  label: string;
  costLabel: string;
  level: number;
  parentId: string | null;
  isCollapsed: boolean;
  valueRatio: number; // 0 to 1 representing size/importance
}

interface TreeLink {
  id: string;
  source: TreeNode;
  target: TreeNode;
}

export default function TheLoom({
  a,
  b,
  f_n,
  caseType,
  activeLevel,
  highlightTerm = null,
  className = '',
}: TheLoomProps) {
  
  // Decide the accent color based on Case type
  const colorMap = {
    case1: {
      primary: '#4CC9F0', // Cyan
      glow: 'rgba(76, 201, 240, 0.4)',
      text: 'text-cyan-merge',
      bg: 'bg-cyan-merge/10',
      border: 'border-cyan-merge/30',
    },
    case2: {
      primary: '#B084F5', // Violet
      glow: 'rgba(176, 132, 245, 0.4)',
      text: 'text-balanced-violet',
      bg: 'bg-balanced-violet/10',
      border: 'border-balanced-violet/30',
    },
    case3: {
      primary: '#FF6A3D', // Amber
      glow: 'rgba(255, 106, 61, 0.4)',
      text: 'text-amber-split',
      bg: 'bg-amber-split/10',
      border: 'border-amber-split/30',
    },
  };

  const activeColors = caseType ? colorMap[caseType] : {
    primary: '#FF6A3D', // Default amber for neutral/Scene 3
    glow: 'rgba(255, 106, 61, 0.3)',
    text: 'text-amber-split',
    bg: 'bg-amber-split/10',
    border: 'border-amber-split/30',
  };

  // Node size calculations based on Case type
  // Case 1 (Leaf-heavy): Leaves are large, root is small
  // Case 2 (Balanced): Nodes stay roughly the same size
  // Case 3 (Root-heavy): Root is huge, leaves are tiny
  const getNodeSize = (level: number, type: MasterTheoremCase | null) => {
    const baseMin = 10;
    const baseMax = 22;
    if (!type) return 18 - level * 3; // Neutral descending

    if (type === 'case1') {
      // Leaf-heavy: size grows with level
      return baseMin + (level * 4);
    } else if (type === 'case3') {
      // Root-heavy: size shrinks fast with level
      return Math.max(6, baseMax - (level * 5));
    } else {
      // Balanced: relatively stable
      return 15;
    }
  };

  // Helper to format mathematical text inside node
  const getNodeLabel = (level: number, bVal: number) => {
    if (level === 0) return 'n';
    const roundedB = Math.round(bVal * 10) / 10;
    if (level === 1) return `n/${roundedB}`;
    return `n/${roundedB}<sup>${level}</sup>`;
  };

  // Helper to format cost label f(n/b^j)
  const getCostLabel = (level: number, preset: FnPreset, bVal: number) => {
    const roundedB = Math.round(bVal * 10) / 10;
    const term = level === 0 ? 'n' : (level === 1 ? `n/${roundedB}` : `n/${roundedB}<sup>${level}</sup>`);
    
    switch (preset) {
      case 'constant':
        return '1';
      case 'linear':
        return term;
      case 'n_log_n':
        return `${term} log(${term})`;
      case 'quadratic':
        return `${term}²`;
      default:
        return '1';
    }
  };

  // Core Tree Generation Engine
  const { nodes, links } = useMemo(() => {
    const generatedNodes: TreeNode[] = [];
    const generatedLinks: TreeLink[] = [];

    // Root node (Level 0)
    const rootNode: TreeNode = {
      id: 'root',
      x: 300,
      y: 35,
      label: 'n',
      costLabel: getCostLabel(0, f_n, b),
      level: 0,
      parentId: null,
      isCollapsed: false,
      valueRatio: 1.0,
    };
    generatedNodes.push(rootNode);

    // Function to generate children recursively
    const spawnChildren = (parent: TreeNode, currentLevel: number) => {
      if (currentLevel >= activeLevel || currentLevel >= 3) return;

      const nextLevel = currentLevel + 1;
      const drawCount = a > 3 ? 4 : a; // Collapse draw to max 4

      // Layout horizontal spacing variables
      let spacing = 120;
      if (nextLevel === 2) spacing = 32;
      if (nextLevel === 3) spacing = 10;

      for (let i = 0; i < drawCount; i++) {
        const isCollapsed = a > 3 && i === drawCount - 1;
        
        // Calculate offset from parent x
        const offset = (i - (drawCount - 1) / 2) * spacing;
        const childX = parent.x + offset;
        const childY = 35 + nextLevel * 75;

        const childId = `${parent.id}-${i}`;
        const childNode: TreeNode = {
          id: childId,
          x: childX,
          y: childY,
          label: isCollapsed ? '...' : getNodeLabel(nextLevel, b),
          costLabel: isCollapsed ? '' : getCostLabel(nextLevel, f_n, b),
          level: nextLevel,
          parentId: parent.id,
          isCollapsed,
          valueRatio: Math.pow(1 / b, nextLevel),
        };

        generatedNodes.push(childNode);
        
        generatedLinks.push({
          id: `link-${parent.id}-${childId}`,
          source: parent,
          target: childNode,
        });

        // Recursively spawn if not collapsed
        if (!isCollapsed) {
          spawnChildren(childNode, nextLevel);
        }
      }
    };

    spawnChildren(rootNode, 0);

    return { nodes: generatedNodes, links: generatedLinks };
  }, [a, b, f_n, activeLevel]);

  // Node highlight checker for Scene 3 Formulas
  const isNodeHighlighted = (node: TreeNode) => {
    if (!highlightTerm) return true;
    if (highlightTerm === 'T(n)' && node.id === 'root') return true;
    if (highlightTerm === 'T(n/b)' && node.level === 1 && !node.isCollapsed) return true;
    return false;
  };

  const isLinkHighlighted = (link: TreeLink) => {
    if (!highlightTerm) return true;
    if (highlightTerm === 'a' && link.source.id === 'root') return true;
    if (highlightTerm === 'f(n)' && link.source.id === 'root') return true;
    return false;
  };

  return (
    <div className={`relative w-full border border-graphite-panel bg-stage-black/50 rounded-2xl p-4 md:p-6 backdrop-blur-sm shadow-2xl flex flex-col items-center ${className}`}>
      
      {/* Visual Header displaying current case or parameters */}
      <div className="w-full flex flex-wrap justify-between items-center gap-2 mb-4 border-b border-graphite-panel pb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-500 font-display">Active Recurrence</span>
          <div className="bg-graphite-panel px-2.5 py-1 rounded-md border border-gray-800 text-xs font-mono text-parchment">
            T(n) = <span className="text-amber-split font-bold">{a}</span>T(n/<span className="text-cyan-merge font-bold">{b}</span>) + <span className="text-balanced-violet font-bold">
              {f_n === 'constant' ? '1' : f_n === 'linear' ? 'n' : f_n === 'n_log_n' ? 'n log n' : 'n²'}
            </span>
          </div>
        </div>
        
        {caseType && (
          <div className={`text-xs px-3 py-1 rounded-full border ${activeColors.border} ${activeColors.bg} font-display font-semibold uppercase tracking-wide flex items-center gap-1.5`}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeColors.primary }}></span>
            {caseType === 'case1' && 'Case 1: Leaf-Heavy'}
            {caseType === 'case2' && 'Case 2: Balanced'}
            {caseType === 'case3' && 'Case 3: Root-Heavy'}
          </div>
        )}
      </div>

      {/* SVG Stage */}
      <div className="w-full max-w-[600px] aspect-[600/320] relative">
        <svg
          viewBox="0 0 600 320"
          className="w-full h-full overflow-visible select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Soft Glow Filter for nodes */}
            <filter id="glow-node" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            
            {/* Custom line marker for arrowheads if wanted, or gradients */}
            <linearGradient id="link-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={activeColors.primary} stopOpacity="0.8" />
              <stop offset="100%" stopColor={activeColors.primary} stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Draw Links (Lines) */}
          <g>
            <AnimatePresence>
              {links.map((link) => {
                const highlighted = isLinkHighlighted(link);
                const opacityVal = highlighted ? (link.target.isCollapsed ? 0.3 : 0.6) : 0.15;
                const dashArray = highlightTerm === 'a' ? '4,4' : 'none';
                
                return (
                  <motion.line
                    key={link.id}
                    x1={link.source.x}
                    y1={link.source.y}
                    x2={link.target.x}
                    y2={link.target.y}
                    stroke={activeColors.primary}
                    strokeWidth={highlighted ? (highlightTerm === 'f(n)' ? 3.5 : 2) : 1}
                    strokeDasharray={dashArray}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: opacityVal }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                );
              })}
            </AnimatePresence>
          </g>

          {/* Draw Nodes */}
          <g>
            <AnimatePresence>
              {nodes.map((node) => {
                const highlighted = isNodeHighlighted(node);
                const size = getNodeSize(node.level, caseType);
                const isRoot = node.id === 'root';
                
                return (
                  <motion.g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ 
                      scale: 1, 
                      opacity: highlighted ? (node.isCollapsed ? 0.5 : 1) : 0.2 
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 120 }}
                  >
                    {/* Pulsing glow ring behind node */}
                    {!node.isCollapsed && highlighted && (
                      <motion.circle
                        r={size + 6}
                        fill="none"
                        stroke={activeColors.primary}
                        strokeWidth="1"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ 
                          opacity: [0.1, 0.3, 0.1],
                          scale: [1, 1.15, 1],
                        }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 3, 
                          ease: 'easeInOut' 
                        }}
                      />
                    )}

                    {/* Main Node Circle */}
                    <circle
                      r={size}
                      fill={node.isCollapsed ? '#1F2023' : '#0B0C0E'}
                      stroke={node.isCollapsed ? '#4A4A4A' : activeColors.primary}
                      strokeWidth={isRoot ? 3 : 2}
                      className="cursor-pointer transition-colors duration-200"
                      style={{
                        filter: !node.isCollapsed && highlighted ? 'url(#glow-node)' : 'none',
                      }}
                    />

                    {/* Mathematical Text Label inside or above the node */}
                    {!node.isCollapsed ? (
                      <text
                        y={size > 14 ? 4 : 3}
                        textAnchor="middle"
                        fill={highlighted ? '#E8E4DA' : '#888888'}
                        className={`font-sans select-none pointer-events-none transition-all duration-200 font-semibold`}
                        style={{ fontSize: size > 16 ? '11px' : size > 12 ? '9px' : '7px' }}
                      >
                        {node.level === 0 ? 'n' : `n/${b}`}
                        {node.level > 1 && (
                          <tspan dy="-4" fontSize="7px">
                            {node.level}
                          </tspan>
                        )}
                      </text>
                    ) : (
                      <text
                        y={2}
                        textAnchor="middle"
                        fill="#6B7280"
                        className="font-mono text-[10px] font-bold select-none pointer-events-none"
                      >
                        ···
                      </text>
                    )}

                    {/* Level cost label floating directly next to parent or node for f(n) highlighting */}
                    {!node.isCollapsed && highlightTerm === 'f(n)' && node.level === 0 && (
                      <motion.g
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="pointer-events-none"
                      >
                        <rect
                          x={size + 8}
                          y={-14}
                          width={72}
                          height={20}
                          rx={4}
                          fill="#1A1B1E"
                          stroke={activeColors.primary}
                          strokeWidth="1"
                        />
                        <text
                          x={size + 44}
                          y={0}
                          textAnchor="middle"
                          fill="#E8E4DA"
                          className="font-mono text-[10px]"
                        >
                          glue: f(n)
                        </text>
                      </motion.g>
                    )}
                  </motion.g>
                );
              })}
            </AnimatePresence>
          </g>

          {/* Level Annotation Bars (Drawn on the left side) */}
          {activeLevel >= 0 && (
            <g transform="translate(15, 0)">
              {Array.from({ length: activeLevel + 1 }).map((_, idx) => {
                const yPos = 35 + idx * 75;
                const isLevelActive = true;
                
                return (
                  <g key={`lvl-ann-${idx}`} className="opacity-80">
                    {/* Dotted horizontal line from left to tree edge */}
                    <line
                      x1={10}
                      y1={yPos}
                      x2={100}
                      y2={yPos}
                      stroke="#2A2B2E"
                      strokeDasharray="2,4"
                      strokeWidth="1.5"
                    />
                    
                    {/* Level Circle label */}
                    <circle
                      cx={10}
                      cy={yPos}
                      r={10}
                      fill="#1A1B1E"
                      stroke={isLevelActive ? activeColors.primary : '#2A2B2E'}
                      strokeWidth="1"
                    />
                    <text
                      x={10}
                      y={yPos + 3}
                      textAnchor="middle"
                      fill={isLevelActive ? '#E8E4DA' : '#6B7280'}
                      className="font-mono text-[9px] font-semibold"
                    >
                      {idx}
                    </text>

                    {/* Level detail indicator */}
                    <text
                      x={26}
                      y={yPos - 2}
                      fill="#6B7280"
                      className="font-display text-[8px] tracking-wider uppercase"
                    >
                      Level
                    </text>
                    <text
                      x={26}
                      y={yPos + 7}
                      fill={isLevelActive ? '#E8E4DA' : '#4B4B4B'}
                      className="font-mono text-[9px]"
                    >
                      {idx === 0 ? 'Root' : idx === 3 ? 'Leaves' : `Depth ${idx}`}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* Level-by-level accounting stats grid */}
      <div className="w-full mt-4 grid grid-cols-4 gap-2 border-t border-graphite-panel pt-4 text-center">
        <div>
          <div className="text-[10px] text-gray-500 uppercase font-display tracking-wider mb-1">Depth</div>
          <div className="text-xs font-mono text-gray-400">Level {activeLevel}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-500 uppercase font-display tracking-wider mb-1">Pieces</div>
          <div className="text-xs font-mono text-parchment font-semibold">
            {Math.pow(a, activeLevel)} <span className="text-[10px] text-gray-500 font-sans">({a}<sup>{activeLevel}</sup>)</span>
          </div>
        </div>
        <div>
          <div className="text-[10px] text-gray-500 uppercase font-display tracking-wider mb-1">Size</div>
          <div className="text-xs font-mono text-cyan-merge font-semibold">
            n / {Math.pow(b, activeLevel) === 1 ? '1' : `${Math.pow(b, activeLevel)}`}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-gray-500 uppercase font-display tracking-wider mb-1">Level Glue</div>
          <div className="text-xs font-mono text-balanced-violet font-semibold">
            {f_n === 'constant' 
              ? `${Math.pow(a, activeLevel)}` 
              : f_n === 'linear' 
                ? `n * (${a}/${b})<sup>${activeLevel}</sup>`
                : f_n === 'quadratic'
                  ? `n² * (${a}/${b * b})<sup>${activeLevel}</sup>`
                  : 'complex'
            }
          </div>
        </div>
      </div>
    </div>
  );
}
