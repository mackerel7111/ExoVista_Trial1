import React from 'react';
import { motion } from 'framer-motion';
import { X, Clock, Thermometer, Search, BookOpen, Zap } from 'lucide-react';
import type { Planet } from './ExplorationPage';

interface PlanetDetailCardProps {
  planet: Planet;
  onClose: () => void;
  onLearnTransit: () => void;
}

const PlanetDetailCard: React.FC<PlanetDetailCardProps> = ({ planet, onClose, onLearnTransit }) => {
  const getDiscoveryMethodInfo = (method: string) => {
    switch (method) {
      case 'Transit':
        return {
          description: 'Detected by observing periodic dimming as the planet passes in front of its star',
          icon: <Zap className="w-4 h-4" />
        };
      case 'Radial Velocity':
        return {
          description: 'Detected by measuring the wobble in the star\'s motion caused by gravitational pull',
          icon: <Search className="w-4 h-4" />
        };
      default:
        return {
          description: 'Discovery method information not available',
          icon: <Search className="w-4 h-4" />
        };
    }
  };

  const methodInfo = getDiscoveryMethodInfo(planet.discoveryMethod);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-30"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="glass-panel p-6 max-w-lg w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        {/* Planet Visual */}
        <div className="text-center mb-6">
          <motion.div
            className="inline-block relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${planet.color} shadow-lg mx-auto mb-4 relative overflow-hidden`}>
              {/* Surface details */}
              <div className="absolute inset-0 opacity-40">
                <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-white/30" />
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-black/30" />
                <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 rounded-full bg-white/50" />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-black/30" />
            </div>
            <div className={`absolute inset-0 w-24 h-24 rounded-full bg-gradient-to-br ${planet.color} blur-xl opacity-50 mx-auto`} />
          </motion.div>

          <h2 className="text-2xl font-bold orbitron text-yellow-400 mb-2">{planet.name}</h2>
          <p className="text-gray-400 text-sm">Confirmed Exoplanet</p>
        </div>

        {/* Planet Details */}
        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-gray-700/50">
              <Clock className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">Orbital Period</p>
                <p className="font-semibold text-white">{planet.orbitalPeriod} days</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-gray-700/50">
              <Thermometer className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-sm text-gray-400">Temperature</p>
                <p className="font-semibold text-white">{planet.temperature} K</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-black/20 rounded-lg border border-gray-700/50">
            <div className="flex items-start gap-3">
              {methodInfo.icon}
              <div>
                <p className="font-semibold text-white mb-1">Discovery Method: {planet.discoveryMethod}</p>
                <p className="text-sm text-gray-400 leading-relaxed">{methodInfo.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Learn Transit Method Button */}
        {planet.discoveryMethod === 'Transit' && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLearnTransit}
            className="w-full py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            Learn Transit Method
          </motion.button>
        )}

        {planet.discoveryMethod !== 'Transit' && (
          <div className="text-center py-3 text-gray-500 text-sm">
            Transit method learning available for transit-discovered planets
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default PlanetDetailCard;