import React from 'react';
import { Briefcase, GraduationCap, Handshake, Users2, TrendingUp, Megaphone } from 'lucide-react';

const iconMap = {
  'Coaching': Users2,
  'Educație': GraduationCap,
  'Negociere': Handshake,
  'Leadership': Briefcase,
  'Marketing': Megaphone,
  'Dezvoltare personală': TrendingUp
};

const ApplicationsSection = ({ applications }) => {
  return (
    <section className="py-20 relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-slate-50/88 to-white/85"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1e40af' }}>
              Aplicații practice
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#475569' }}>
              NLP este utilizat în contexte profesionale concrete
            </p>
          </div>

          {/* Applications grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, index) => {
              const Icon = iconMap[app] || Briefcase;
              return (
                <div 
                  key={index}
                  className="group text-center p-6 rounded-xl transition-all duration-300 hover:shadow-2xl cursor-pointer relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(241,245,249,0.95) 100%)',
                    border: '1px solid rgba(30, 64, 175, 0.1)'
                  }}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {/* Hover gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300"
                         style={{ 
                           background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)'
                         }}
                    >
                      <Icon className="w-8 h-8 text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold group-hover:text-white transition-colors"
                        style={{ color: '#1e3a8a' }}
                    >
                      {app}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationsSection;
