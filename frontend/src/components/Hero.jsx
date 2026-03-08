import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Users, Award } from 'lucide-react';

const Hero = ({ data, onCTAClick }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-blue-900/40 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
            <Award className="w-4 h-4 text-blue-300" />
            <span className="text-sm text-blue-200">Certificare Internațională NLP</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            {data.headline}
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed max-w-3xl mx-auto animate-fade-in-delay">
            {data.subheadline}
          </p>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4 animate-fade-in-delay-2">
            <Button
              onClick={onCTAClick}
              size="lg"
              className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 rounded-lg font-semibold shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300 group">

              {data.ctaButton}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Trust line */}
            <div className="flex items-center gap-2 text-blue-200 text-sm">
              <Users className="w-4 h-4" />
              <span className="!text-[#000000]">{data.trustLine}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>);

};

export default Hero;