import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const LearningSection = ({ topics }) => {
  return (
    <section className="py-20 relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-slate-900/75"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Ce vei învăța
            </h2>
            <p className="text-xl text-blue-100">
              Abilități practice pentru comunicare și schimbare comportamentală
            </p>
          </div>

          {/* Topics list */}
          <div className="space-y-4">
            {topics.map((topic, index) => (
              <div 
                key={index}
                className="group bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <CheckCircle2 className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {topic.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
