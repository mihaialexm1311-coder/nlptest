import React from 'react';
import { Button } from './ui/button';
import { Check, Shield, ArrowRight } from 'lucide-react';

const PricingSection = ({ pricing, onCTAClick }) => {
  return (
    <section className="py-20 relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/90"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1e40af' }}>
              Investește în dezvoltarea ta
            </h2>
            <p className="text-xl text-slate-600">
              Alege varianta de plată care ți se potrivește
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Plată integrală */}
            <div 
              className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 border-2 border-blue-400 shadow-xl hover:shadow-2xl transition-all duration-300 relative"
              data-aos="fade-right"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Cea mai populară
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 mt-4">
                {pricing.full.title}
              </h3>
              
              <div className="mb-6">
                <span className="text-5xl font-bold text-blue-600">
                  {pricing.full.price} RON
                </span>
                {pricing.full.originalPrice &&
                <span className="text-2xl text-slate-400 line-through ml-3">
                    {pricing.full.originalPrice} RON
                  </span>
                }
              </div>

              <ul className="space-y-3 mb-8">
                {pricing.full.features.map((feature, index) =>
                <li key={index} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                )}
              </ul>

              <Button
                onClick={onCTAClick}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:shadow-lg group">

                Rezervă acum
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Plată în rate */}
            <div 
              className="bg-white rounded-2xl p-8 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300"
              data-aos="fade-left"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {pricing.installments.title}
              </h3>
              
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-slate-900">
                    {pricing.installments.monthlyPrice} RON
                  </span>
                  <span className="text-xl text-slate-600">
                    / lună
                  </span>
                </div>
                <p className="text-slate-600 mt-2">
                  {pricing.installments.months} rate x {pricing.installments.monthlyPrice} RON
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {pricing.installments.features.map((feature, index) =>
                <li key={index} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-slate-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                )}
              </ul>

              <Button
                onClick={onCTAClick}
                variant="outline"
                className="w-full border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white py-6 text-lg font-semibold rounded-lg transition-all duration-300 group">

                Rezervă acum
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Garanție */}
          <div 
            className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-400 shadow-lg"
            data-aos="flip-up"
            data-aos-delay="200"
          >
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <Shield className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-green-900 mb-3">
                  Garanție 100% Banii Înapoi
                </h3>
                <p className="text-lg text-green-800 leading-relaxed">
                  Dacă nu înveți nimic util pe parcursul cursului, îți returnăm banii pentru fiecare modul în parte. 
                  <span className="font-semibold"> Pur și simplu trimite un email</span> și procesăm returnarea imediat. 
                  Fără întrebări, fără complicații.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default PricingSection;