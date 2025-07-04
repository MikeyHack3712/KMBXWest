import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, Maximize2, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

const Process360Viewer = () => {
  const [currentStage, setCurrentStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [rotation, setRotation] = useState(0);
  const viewerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const processStages = [
    {
      id: 'design',
      title: 'Design & Planning',
      description: 'Architects and engineers create detailed blueprints and 3D models',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      duration: '2-4 weeks',
      highlights: ['Custom floor plans', '3D modeling', 'Engineering analysis', 'Permit preparation']
    },
    {
      id: 'foundation',
      title: 'Site Preparation',
      description: 'Foundation and utilities are prepared at the installation site',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      duration: '1-2 weeks',
      highlights: ['Site survey', 'Foundation pouring', 'Utility connections', 'Access preparation']
    },
    {
      id: 'factory',
      title: 'Factory Construction',
      description: 'Modules are built in controlled factory environment with precision',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      duration: '6-10 weeks',
      highlights: ['Climate-controlled assembly', 'Quality inspections', 'Interior finishing', 'System testing']
    },
    {
      id: 'transport',
      title: 'Transportation',
      description: 'Completed modules are carefully transported to the site',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      duration: '1-3 days',
      highlights: ['Specialized transport', 'Route planning', 'Careful handling', 'Delivery coordination']
    },
    {
      id: 'assembly',
      title: 'On-Site Assembly',
      description: 'Modules are positioned and connected to create the complete home',
      image: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      duration: '2-5 days',
      highlights: ['Crane placement', 'Module connection', 'Sealing and finishing', 'System integration']
    },
    {
      id: 'completion',
      title: 'Final Inspection',
      description: 'Quality checks and final touches before handover',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      duration: '1 week',
      highlights: ['Quality inspection', 'Final walkthrough', 'Documentation', 'Key handover']
    }
  ];

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setRotation(prev => (prev + 1) % 360);
      }, 50);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setRotation(0);
    setIsPlaying(false);
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement && viewerRef.current) {
      viewerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const nextStage = () => {
    setCurrentStage((prev) => (prev + 1) % processStages.length);
    setRotation(0);
  };

  const prevStage = () => {
    setCurrentStage((prev) => (prev - 1 + processStages.length) % processStages.length);
    setRotation(0);
  };

  const currentProcess = processStages[currentStage];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            360° Construction Process
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience our modular home construction process from every angle
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 360 Viewer */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div 
              ref={viewerRef}
              className="relative bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-700"
              style={{ aspectRatio: '16/9' }}
            >
              {/* 360 Image */}
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-75 ease-linear"
                style={{ 
                  backgroundImage: `url(${currentProcess.image})`,
                  transform: `rotate(${rotation}deg) scale(1.2)`,
                  transformOrigin: 'center center'
                }}
              />
              
              {/* Overlay Controls */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30">
                {/* Top Controls */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                    360° View
                  </Badge>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-white hover:bg-white/20 backdrop-blur-sm"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleFullscreen}
                      className="text-white hover:bg-white/20 backdrop-blur-sm"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    onClick={handlePlayPause}
                    className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white/50 transition-all duration-300"
                  >
                    {isPlaying ? (
                      <Pause className="w-8 h-8 text-white" />
                    ) : (
                      <Play className="w-8 h-8 text-white ml-1" />
                    )}
                  </Button>
                </div>

                {/* Bottom Controls */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleReset}
                      className="text-white hover:bg-white/20 backdrop-blur-sm"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    
                    <div className="text-white text-sm backdrop-blur-sm bg-black/30 px-3 py-1 rounded-full">
                      {rotation}° rotation
                    </div>
                  </div>
                </div>

                {/* Stage Navigation */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={prevStage}
                    className="text-white hover:bg-white/20 backdrop-blur-sm"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={nextStage}
                    className="text-white hover:bg-white/20 backdrop-blur-sm"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Process Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {currentStage + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {currentProcess.title}
                  </h3>
                  <Badge variant="outline" className="text-earth-primary border-blue-400">
                    {currentProcess.duration}
                  </Badge>
                </div>
              </div>
              
              <p className="text-lg text-gray-300 mb-6">
                {currentProcess.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-lg">Key Highlights:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentProcess.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-earth-primary rounded-full"></div>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Progress */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <h4 className="font-semibold text-white mb-4">Construction Progress</h4>
                <div className="space-y-3">
                  {processStages.map((stage, index) => (
                    <div 
                      key={stage.id}
                      className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-all ${
                        index === currentStage 
                          ? 'bg-earth-primary/30 text-white' 
                          : index < currentStage 
                            ? 'bg-green-600/20 text-green-300'
                            : 'text-gray-400'
                      }`}
                      onClick={() => setCurrentStage(index)}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        index === currentStage 
                          ? 'bg-earth-primary text-white' 
                          : index < currentStage 
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-600 text-gray-300'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="text-sm">{stage.title}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Process360Viewer;