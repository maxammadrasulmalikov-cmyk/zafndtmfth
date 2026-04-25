import React, { useMemo, useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'motion/react';
import { Person, malikovData, boltabayevData } from '../data';
import { cn } from '../lib/utils';
import { User, Calendar, ChevronRight, Share2, Printer, ZoomIn, ZoomOut, Heart } from 'lucide-react';

interface TreeNode extends d3.HierarchyNode<Person> {
  x: number;
  y: number;
}

export default function FamilyTree() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [zoomLevel, setZoomLevel] = useState(0.5);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { nodes, links } = useMemo(() => {
    if (!dimensions.width || !dimensions.height) return { nodes: [], links: [] };

    // Function to calculate a tree for a given root
    const getTreeData = (data: Person, xOffset: number, yInverted: boolean = false) => {
      const treeLayout = d3.tree<Person>()
        .size([dimensions.width * 1.5, dimensions.height * 2.5])
        .separation((a, b) => (a.parent === b.parent ? 2 : 4));

      const root = d3.hierarchy(data);
      const tree = treeLayout(root);
      
      const nodes = tree.descendants().map(d => {
        // Ancestors at the top, descendants at the bottom
        const yPos = d.y + 200;
        const xPos = (d.x - (dimensions.width * 1.5) / 2) + xOffset;
        
        return {
          ...d,
          x: xPos,
          y: yPos
        } as TreeNode;
      });

      const links = tree.links().map(l => ({
        source: nodes.find(n => n.data === l.source.data)!,
        target: nodes.find(n => n.data === l.target.data)!
      }));

      return { nodes, links };
    };

    const malikov = getTreeData(malikovData, -dimensions.width * 0.8);
    const boltabayev = getTreeData(boltabayevData, dimensions.width * 0.8);

    return {
      nodes: [...malikov.nodes, ...boltabayev.nodes],
      links: [...malikov.links, ...boltabayev.links]
    };
  }, [dimensions]);

  const renderHierarchy = (nodes: TreeNode[], links: any[]) => (
    <>
      {/* Root Trunk split from bottom */}
      <motion.path
        d={`M 0,${dimensions.height * 2.5 + 500} Q 0,${dimensions.height * 2.5 + 100} ${-dimensions.width * 0.5},${dimensions.height * 2.5}`}
        stroke="#4b3621"
        strokeWidth="80"
        fill="none"
        strokeLinecap="round"
        className="opacity-10"
      />
      <motion.path
        d={`M 0,${dimensions.height * 2.5 + 500} Q 0,${dimensions.height * 2.5 + 100} ${dimensions.width * 0.5},${dimensions.height * 2.5}`}
        stroke="#4b3621"
        strokeWidth="80"
        fill="none"
        strokeLinecap="round"
        className="opacity-10"
      />

      {links.map((link, i) => {
        const midY = (link.source.y + link.target.y) / 2;
        const curve = `M ${link.source.x},${link.source.y} C ${link.source.x},${midY} ${link.target.x},${midY} ${link.target.x},${link.target.y}`;
        
        return (
          <motion.path
            key={`link-${i}`}
            d={curve}
            fill="none"
            stroke="#4b3621"
            strokeWidth={Math.max(3, 22 - link.source.depth * 4)}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 2.5, delay: link.source.depth * 0.1 }}
          />
        );
      })}

      {nodes.map((node, i) => (
        <motion.g
          key={`node-${i}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: node.depth * 0.05 + 0.5, type: 'spring' }}
          className="cursor-pointer"
          onClick={() => setSelectedPerson(node.data)}
        >
          {/* Organic Foliage Clusters */}
          <circle 
            cx={node.x} 
            cy={node.y} 
            r={node.data.name.includes("ZAKARIYO") ? 120 : 70} 
            fill="#166534" 
            fillOpacity={0.08}
          />
          <circle cx={node.x - 30} cy={node.y - 20} r="50" fill="#166534" fillOpacity="0.04" />
          <circle cx={node.x + 30} cy={node.y - 20} r="50" fill="#166534" fillOpacity="0.04" />
          
          <foreignObject
            x={node.x - 90}
            y={node.y - 50}
            width="180"
            height="100"
            className="overflow-visible"
          >
            <div className={cn(
              "flex flex-col items-center justify-center p-4 rounded-[2.5rem] bg-white shadow-2xl transition-all hover:scale-125 border border-stone-100",
              node.data.name.includes("ZAKARIYO") && "border-amber-600 ring-[12px] ring-amber-50/50 scale-[1.8] z-20 shadow-amber-900/10",
              selectedPerson === node.data && "ring-4 ring-amber-500/30 border-amber-500 z-50",
            )}>
              {node.data.relation && (
                <span className="text-[9px] font-black text-amber-800/60 uppercase tracking-[0.3em] mb-1">
                  {node.data.relation}
                </span>
              )}
              <span className={cn(
                "font-display font-black text-center leading-none text-stone-900 uppercase tracking-tighter whitespace-nowrap",
                node.data.name.includes("ZAKARIYO") ? "text-xl" : "text-[11px]"
              )}>
                {node.data.name.split(' ').pop()}
              </span>
              <span className="text-[8px] text-stone-300 mt-1 font-black font-mono">
                {node.data.birthYear}
              </span>
            </div>
          </foreignObject>
        </motion.g>
      ))}
    </>
  );

  return (
    <div className="relative w-full min-h-screen bg-white" ref={containerRef}>
      {/* Interactive HUD - Minimal and Large */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex items-center gap-6 bg-white/90 backdrop-blur-xl p-6 rounded-[2.5rem] border border-stone-200 shadow-2xl print:hidden">
        <button 
          onClick={() => {
            setPosition({ x: 0, y: 0 });
            setZoomLevel(0.5);
          }}
          className="px-6 py-3 bg-stone-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:bg-stone-800 transition-all font-display"
        >
          Shajarani Markazlash
        </button>
        <div className="h-8 w-px bg-stone-100 mx-2" />
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest font-mono shrink-0">Masshtab</span>
          <input 
            type="range" 
            min="0.05" 
            max="2" 
            step="0.01" 
            value={zoomLevel} 
            onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
            className="w-48 h-1 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-amber-900"
          />
          <span className="text-[10px] font-black text-stone-900 min-w-[3ch] font-mono">{Math.round(zoomLevel * 100)}%</span>
        </div>
      </div>

      <svg 
        ref={svgRef}
        className="w-full h-full cursor-grab active:cursor-grabbing min-h-screen"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ height: '3000px' }} // Massive canvas
      >
        <g style={{ transform: `translate(${dimensions.width/2 + position.x}px, ${dimensions.height/4 + position.y}px) scale(${zoomLevel})`, transformOrigin: 'center center' }}>
          {renderHierarchy(nodes, links)}
        </g>
        <defs>
          <radialGradient id="goldGlow">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <AnimatePresence>
        {selectedPerson && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute top-0 right-0 h-full w-full max-w-sm bg-white border-l border-stone-200 shadow-2xl z-20 overflow-y-auto"
          >
            <div className="p-10">
              <button 
                onClick={() => setSelectedPerson(null)}
                className="mb-10 p-3 hover:bg-stone-50 rounded-2xl transition-all text-stone-400 hover:text-stone-900"
                aria-label="Yopish"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="flex flex-col items-center mb-10">
                <div className="w-32 h-32 bg-stone-50 rounded-[2.5rem] flex items-center justify-center mb-6 border border-stone-100 shadow-inner relative">
                  <User className="w-16 h-16 text-amber-900 opacity-40 relative z-10" />
                </div>
                <h2 className="text-3xl font-display font-bold text-stone-900 text-center leading-tight uppercase tracking-tight">{selectedPerson.name}</h2>
                <div className="flex items-center gap-3 mt-4 text-amber-900/60 transition-colors">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold font-mono tracking-widest">{selectedPerson.birthYear || 'Tarixiy'} — {selectedPerson.deathYear || 'BUGUNGI KUN'}</span>
                </div>
                {selectedPerson.relation && (
                  <span className="mt-2 px-4 py-1 bg-amber-50 text-amber-900 text-[10px] font-black uppercase tracking-widest rounded-full">
                    {selectedPerson.relation}
                  </span>
                )}
              </div>

              <div className="space-y-8">
                <section>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-4 border-b border-stone-100 pb-2">Shaxsiy Ma'lumotlar</h4>
                  <div className="bg-stone-50 rounded-2xl p-6 space-y-4 border border-stone-100">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-500 font-medium font-serif italic">Ism Familiya:</span>
                      <span className="text-stone-900 font-bold">{selectedPerson.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm pt-4 border-t border-stone-100">
                      <span className="text-stone-500 font-medium font-serif italic">Holati:</span>
                      <span className={cn(
                        "text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-[0.2em]",
                        selectedPerson.deathYear ? "bg-stone-200 text-stone-600" : "bg-green-100 text-green-700"
                      )}>
                        {selectedPerson.deathYear ? 'VAFOT ETGAN' : 'HAYOT'}
                      </span>
                    </div>
                  </div>
                </section>

                {selectedPerson.children && selectedPerson.children.length > 0 && (
                  <section>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-4 border-b border-stone-100 pb-2">Yaun Avlodlari ({selectedPerson.children.length})</h4>
                    <div className="grid gap-3">
                       {selectedPerson.children.map((child, i) => (
                         <div 
                           key={i} 
                           className="group flex items-center gap-4 p-4 bg-stone-50 hover:bg-white hover:shadow-lg rounded-2xl cursor-pointer transition-all border border-stone-100 hover:border-amber-200 hover:scale-[1.02]"
                           onClick={() => setSelectedPerson(child)}
                         >
                           <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm border border-stone-100">
                             <User className="w-5 h-5 text-stone-300 group-hover:text-amber-600 transition-colors" />
                           </div>
                           <div className="flex flex-col min-w-0">
                             <span className="text-sm font-bold text-stone-800 truncate">{child.name}</span>
                             <span className="text-[9px] text-stone-400 font-mono tracking-widest">{child.birthYear || 'Tarixiy'}-YIL</span>
                           </div>
                         </div>
                       ))}
                    </div>
                  </section>
                )}
              </div>
              
              <div className="mt-16 flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-amber-900 text-white rounded-2xl hover:bg-amber-800 transition-all font-black text-xs uppercase tracking-widest shadow-xl shadow-amber-900/20">
                  <Share2 className="w-4 h-4" />
                  Ulashish
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
