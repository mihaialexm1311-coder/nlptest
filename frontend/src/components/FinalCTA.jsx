import React from 'react';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

const FinalCTA = ({ data, onCTAClick }) => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-slate-800/60 to-blue-900/70"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            {data.headline}
          </h2>

          <Button 
            onClick={onCTAClick}
            size="lg"
            className="bg-white text-blue-900 hover:bg-blue-50 text-xl px-10 py-7 rounded-lg font-semibold shadow-2xl hover:shadow-white/30 hover:scale-105 transition-all duration-300 group"
          >
            {data.ctaButton}
            <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
