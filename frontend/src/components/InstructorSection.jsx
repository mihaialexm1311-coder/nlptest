import React from 'react';
import { Award, BookOpen, Users } from 'lucide-react';

const InstructorSection = ({ instructor }) => {
  return (
    <section className="py-20 relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-slate-900/72"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Trainer
            </h2>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-10 border border-slate-200 shadow-lg">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                {/* Instructor photo */}
                {instructor.photo ? (
                  <div className="mb-4">
                    <img 
                      src={instructor.photo} 
                      alt={instructor.name}
                      className="w-full h-auto rounded-xl shadow-lg object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                )}
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {instructor.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-2">
                  {instructor.title}
                </p>
                <p className="text-slate-600 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  {instructor.experience}
                </p>
              </div>

              <div className="md:col-span-2 space-y-6">
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-blue-600" />
                    Certificări
                  </h4>
                  <ul className="space-y-2">
                    {instructor.certifications.map((cert, index) => (
                      <li key={index} className="text-slate-700 pl-4 border-l-2 border-blue-300">
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <h4 className="font-semibold text-slate-900 mb-3">
                    Filosofia de training
                  </h4>
                  <p className="text-slate-700 leading-relaxed italic">
                    "{instructor.philosophy}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorSection;
