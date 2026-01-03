import React from 'react';
import { motion } from 'framer-motion';

const StoryViewer = ({ story, characterName }) => {
  if (!story) return null;

  // Split story into paragraphs
  const paragraphs = story.split('\n').filter(p => p.trim());

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
      data-testid="story-viewer"
    >
      {/* Parchment Background */}
      <div 
        className="parchment-bg rounded p-8 md:p-12 shadow-xl"
        style={{
          backgroundImage: `url("https://images.pexels.com/photos/235985/pexels-photo-235985.jpeg")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#f5e6c8]/90 rounded" />
        
        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto">
          {/* Decorative Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-4">
              <div className="h-px w-12 bg-[#7f1d1d]/30" />
              <span className="font-cinzel text-sm uppercase tracking-[0.3em] text-[#7f1d1d]/60">
                A Lenda de
              </span>
              <div className="h-px w-12 bg-[#7f1d1d]/30" />
            </div>
            <h2 className="font-cinzel text-3xl md:text-4xl text-[#292524] mt-2">
              {characterName}
            </h2>
          </div>

          {/* Story Text */}
          <div className="space-y-6">
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`story-text text-justify ${index === 0 ? 'drop-cap' : ''}`}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Decorative Footer */}
          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-3">
              <div className="h-px w-16 bg-[#7f1d1d]/30" />
              <div className="w-3 h-3 rotate-45 border border-[#7f1d1d]/30" />
              <div className="h-px w-16 bg-[#7f1d1d]/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Aged paper edge effect */}
      <div className="absolute inset-0 pointer-events-none rounded overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-black/10 to-transparent" />
        <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-black/10 to-transparent" />
        <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-l from-black/10 to-transparent" />
      </div>
    </motion.div>
  );
};

export default StoryViewer;
