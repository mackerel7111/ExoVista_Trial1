import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Planet } from './ExplorationPage';

interface PlanetUniverseProps {
  planets: Planet[];
  onPlanetClick: (planet: Planet) => void;
}

const PlanetUniverse: React.FC<PlanetUniverseProps> = ({ planets, onPlanetClick }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    
    setRotation(prev => ({
      x: prev.x + deltaY * 0.5,
      y: prev.y + deltaX * 0.5
    }));
    
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    setZoom(prev => Math.max(0.5, Math.min(3, prev + delta)));
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  const getSizeClass = (size: Planet['size']) => {
    switch (size) {
      case 'small': return 'w-8 h-8 md:w-12 md:h-12';
      case 'medium': return 'w-12 h-12 md:w-16 md:h-16';
      case 'large': return 'w-16 h-16 md:w-20 md:h-20';
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Background stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* 3D Universe Container */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `scale(${zoom}) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
        animate={{
          rotateZ: [0, 360]
        }}
        transition={{
          duration: 300,
          ease: 'linear',
          repeat: Infinity
        }}
      >
        {planets.map((planet, index) => (
          <motion.div
            key={planet.id}
            className="absolute cursor-pointer"
            style={{
              left: `${planet.position.x}%`,
              top: `${planet.position.y}%`,
              transform: `translateZ(${Math.sin(index * 0.5) * 100}px)`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ 
              scale: 1.2,
              rotateY: 180,
              transition: { duration: 0.3 }
            }}
            onClick={(e) => {
              e.stopPropagation();
              onPlanetClick(planet);
            }}
          >
            {/* Planet Glow */}
            <div className={`absolute inset-0 ${getSizeClass(planet.size)} rounded-full blur-lg bg-gradient-to-br ${planet.color} opacity-50`} />
            
            {/* Planet Body */}
            <div className={`relative ${getSizeClass(planet.size)} rounded-full bg-gradient-to-br ${planet.color} shadow-lg overflow-hidden`}>
              {/* Surface details */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-white/20" />
                <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-black/20" />
                <div className="absolute top-1/2 right-1/3 w-1 h-1 rounded-full bg-white/30" />
              </div>
              
              {/* Atmospheric glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-black/20" />
            </div>

            {/* Planet Label */}
            <motion.div 
              className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 glass-panel text-xs font-medium text-center whitespace-nowrap pointer-events-none"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 + 0.5 }}
            >
              {planet.name}
            </motion.div>

            {/* Orbital Ring */}
            <motion.div 
              className="absolute inset-0 pointer-events-none"
              style={{
                transform: `scale(${2 + Math.sin(index) * 0.5})`
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 20 + index * 5,
                ease: 'linear',
                repeat: Infinity
              }}
            >
              <div className="w-full h-full border border-white/10 rounded-full" />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Controls Info */}
      <div className="absolute top-4 right-4 text-xs text-gray-400 bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-gray-700/50">
        <p className="mb-1">🖱️ Drag to rotate</p>
        <p className="mb-1">🔍 Scroll to zoom</p>
        <p>🪐 Click planets to explore</p>
      </div>
    </div>
  );
};

export default PlanetUniverse;