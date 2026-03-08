import React from 'react';
import { Calendar, Video, Zap, BarChart } from 'lucide-react';

const componentIcons = {
  'Concept': BarChart,
  'Demonstrație': Video,
  'Practică': Zap,
  'Feedback': BarChart
};

const CourseStructure = ({ structure }) => {
  return (
    <section className="py-20 relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-slate-900/70"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Structura cursului
            </h2>
            <p className="text-xl text-blue-100">
              Training structurat pentru rezultate măsurabile
            </p>
          </div>

          {/* Course details */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Calendar className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900 mb-1">Durată</h3>
              <p className="text-slate-600">{structure.duration}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Video className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900 mb-1">Format</h3>
              <p className="text-slate-600">{structure.format}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Zap className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900 mb-1">Practică</h3>
              <p className="text-slate-600">{structure.practice}</p>
            </div>
          </div>

          {/* Module components */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              Fiecare modul include:
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {structure.components.map((component, index) => {
                const Icon = componentIcons[component.title] || BarChart;
                return (
                  <div key={index} className="text-center">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                        <Icon className="w-8 h-8 text-blue-600" />
                      </div>
                      {index < structure.components.length - 1 && (
                        <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-blue-200"></div>
                      )}
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">
                      {component.title}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {component.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseStructure;
