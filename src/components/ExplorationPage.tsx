import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, BookOpen } from 'lucide-react';
import PlanetUniverse from './PlanetUniverse';
import PlanetDetailCard from './PlanetDetailCard';
import TransitLearning from './TransitLearning';

export interface Planet {
  id: number;
  name: string;
  orbitalPeriod: number;
  discoveryMethod: string;
  temperature: number;
  size: 'small' | 'medium' | 'large';
  position: { x: number; y: number };
  color: string;
}

const ExplorationPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [showTransitLearning, setShowTransitLearning] = useState(false);

  const planets: Planet[] = [
    {
      id: 1,
      name: 'Kepler-442b',
      orbitalPeriod: 112.3,
      discoveryMethod: 'Transit',
      temperature: 233,
      size: 'medium',
      position: { x: 20, y: 30 },
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 2,
      name: 'HD 40307g',
      orbitalPeriod: 197.8,
      discoveryMethod: 'Radial Velocity',
      temperature: 227,
      size: 'large',
      position: { x: 70, y: 20 },
      color: 'from-green-400 to-green-600'
    },
    {
      id: 3,
      name: 'Gliese 667Cc',
      orbitalPeriod: 28.1,
      discoveryMethod: 'Transit',
      temperature: 277,
      size: 'small',
      position: { x: 80, y: 60 },
      color: 'from-orange-400 to-red-500'
    },
    {
      id: 4,
      name: 'Kepler-186f',
      orbitalPeriod: 129.9,
      discoveryMethod: 'Transit',
      temperature: 188,
      size: 'medium',
      position: { x: 30, y: 70 },
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 5,
      name: 'Proxima Centauri b',
      orbitalPeriod: 11.2,
      discoveryMethod: 'Radial Velocity',
      temperature: 234,
      size: 'small',
      position: { x: 50, y: 40 },
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 6,
      name: 'TRAPPIST-1e',
      orbitalPeriod: 6.1,
      discoveryMethod: 'Transit',
      temperature: 251,
      size: 'small',
      position: { x: 60, y: 80 },
      color: 'from-teal-400 to-cyan-500'
    }
  ];

  const handlePlanetClick = (planet: Planet) => {
    setSelectedPlanet(planet);
    setShowTransitLearning(false);
  };

  const handleLearnTransit = () => {
    setShowTransitLearning(true);
  };

  const handleCloseLearning = () => {
    setShowTransitLearning(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen cosmic-gradient overflow-hidden"
    >
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative z-20 p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2 glass-panel text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Analysis
            </motion.button>
            
            <div>
              <h1 className="text-2xl md:text-3xl orbitron font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 bg-clip-text text-transparent">
                ExoVista Universe
              </h1>
              <p className="text-gray-300 text-sm">Explore known exoplanets in our interactive cosmic view</p>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:flex items-center gap-2 text-sm text-gray-400"
          >
            <Eye className="w-4 h-4" />
            Click planets to explore
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="relative z-10 h-[calc(100vh-100px)]">
        {/* 3D Universe */}
        <PlanetUniverse planets={planets} onPlanetClick={handlePlanetClick} />

        {/* Planet Detail Card */}
        {selectedPlanet && !showTransitLearning && (
          <PlanetDetailCard 
            planet={selectedPlanet} 
            onClose={() => setSelectedPlanet(null)}
            onLearnTransit={handleLearnTransit}
          />
        )}

        {/* Transit Learning Modal */}
        {showTransitLearning && (
          <TransitLearning onClose={handleCloseLearning} />
        )}
      </div>

      {/* Instructions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 left-6 right-6 md:right-auto md:max-w-sm glass-panel p-4 text-sm text-gray-300"
      >
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-yellow-400 mb-1">How to Explore</p>
            <p>Drag to rotate • Scroll to zoom • Click planets for details</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ExplorationPage;