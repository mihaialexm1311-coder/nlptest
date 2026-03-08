import React from 'react';
import { Brain, MessageSquare, Target, AlertCircle } from 'lucide-react';

const iconMap = {
  0: Brain,
  1: MessageSquare,
  2: Target,
  3: AlertCircle
};

const ProblemSection = ({ problems, statement }) => {
  return (
    <section className="py-20 relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/88"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section intro */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 !text-[#CFCFCF]">
              Multe persoane se confruntă cu:
            </h2>
          </div>

          {/* Problems grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {problems.map((problem, index) => {
              const Icon = iconMap[index] || Brain;
              return (
                <div
                  key={index}
                  className="group p-6 bg-slate-50 rounded-xl hover:bg-blue-50 transition-all duration-300 hover:shadow-lg border border-slate-200 hover:border-blue-300">

                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {problem.description}
                  </p>
                </div>);

            })}
          </div>

          {/* Problem statement */}
          <div 
            className="bg-gradient-to-r from-blue-900 to-slate-800 rounded-2xl p-10 text-center shadow-xl"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <p className="text-xl md:text-2xl text-white leading-relaxed max-w-4xl mx-auto font-medium">
              {statement}
            </p>
          </div>
        </div>
      </div>
    </section>);

};

export default ProblemSection;