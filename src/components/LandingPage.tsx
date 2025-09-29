import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, FileText, Thermometer, Clock, TrendingDown, Sparkles } from 'lucide-react';
import RotatingPlanet from './RotatingPlanet';
import FileUploadArea from './FileUploadArea';
import ManualInputForm from './ManualInputForm';
import ResultDisplay from './ResultDisplay';

interface ExoplanetData {
  orbitalPeriod: number;
  transitDepth: number;
  temperature: number;
}

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [uploadedData, setUploadedData] = useState<ExoplanetData | null>(null);
  const [manualData, setManualData] = useState<ExoplanetData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = (data: ExoplanetData) => {
    setUploadedData(data);
    setManualData(null);
  };

  const handleManualInput = (data: ExoplanetData) => {
    setManualData(data);
    setUploadedData(null);
  };

  const analyzeExoplanet = async () => {
    const data = uploadedData || manualData;
    if (!data) return;

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock analysis result
    const mockResult = {
      isMatch: Math.random() > 0.4,
      matchedPlanet: "Kepler-442b",
      database: "NASA Exoplanet Archive",
      confidence: Math.floor(Math.random() * 30) + 70,
      analysis: data.temperature > 200 && data.temperature < 400 && data.orbitalPeriod > 100 ? 
        "Potentially habitable zone candidate" : "Hot Jupiter-type exoplanet"
    };
    
    setAnalysisResult(mockResult);
    setIsAnalyzing(false);
  };

  const currentData = uploadedData || manualData;
  const canAnalyze = currentData && currentData.orbitalPeriod > 0 && currentData.transitDepth > 0 && currentData.temperature > 0;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen cosmic-gradient overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <RotatingPlanet />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="p-6"
        >
          <h1 className="text-2xl md:text-3xl orbitron font-bold text-center bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 bg-clip-text text-transparent">
            ExoVista
          </h1>
          <p className="text-center text-gray-300 mt-2 text-sm md:text-base">
            Advanced Exoplanet Analysis Platform
          </p>
        </motion.header>

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            {/* Main Headline */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mb-8"
            >
              <h2 className="text-4xl md:text-6xl orbitron font-bold mb-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 bg-clip-text text-transparent">
                Is it a New World?
              </h2>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Upload your exoplanet data or input parameters to discover if you've found something extraordinary
              </p>
            </motion.div>

            {/* Input Panel */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="glass-panel p-6 md:p-8 mb-8"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* File Upload */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-yellow-400">
                    <Upload className="w-5 h-5" />
                    Upload Data File
                  </h3>
                  <FileUploadArea onDataUpload={handleFileUpload} />
                </div>

                {/* Manual Input */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-yellow-400">
                    <FileText className="w-5 h-5" />
                    Manual Input
                  </h3>
                  <ManualInputForm onDataChange={handleManualInput} />
                </div>
              </div>

              {/* Current Data Display */}
              {currentData && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-4 bg-black/20 rounded-lg border border-yellow-400/20"
                >
                  <h4 className="text-lg font-semibold mb-3 text-yellow-400">Current Parameters</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span>Orbital Period: {currentData.orbitalPeriod} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-green-400" />
                      <span>Transit Depth: {currentData.transitDepth}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-red-400" />
                      <span>Temperature: {currentData.temperature} K</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Analysis Button */}
              <div className="text-center mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={analyzeExoplanet}
                  disabled={!canAnalyze || isAnalyzing}
                  className={`
                    px-8 py-4 rounded-full text-lg font-semibold orbitron transition-all duration-300
                    ${canAnalyze 
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black hover:from-yellow-500 hover:to-yellow-600 glow-gold' 
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }
                  `}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Analyzing...
                    </span>
                  ) : (
                    'Check Exoplanet'
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Results */}
            {analysisResult && (
              <ResultDisplay result={analysisResult} />
            )}
          </div>
        </div>

        {/* Explore More Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/explore')}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-silver via-gray-300 to-silver text-black px-6 py-3 rounded-full font-semibold flex items-center gap-2 glow-silver hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
        >
          <Sparkles className="w-5 h-5" />
          Explore More 🌌
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LandingPage;