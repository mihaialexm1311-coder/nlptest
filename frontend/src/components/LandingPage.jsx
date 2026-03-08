import React, { useState } from 'react';
import Hero from './Hero';
import ProblemSection from './ProblemSection';
import LearningSection from './LearningSection';
import ApplicationsSection from './ApplicationsSection';
import CourseStructure from './CourseStructure';
import InstructorSection from './InstructorSection';
import TargetAudience from './TargetAudience';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import PricingSection from './PricingSection';
import GallerySection from './GallerySection';
import FinalCTA from './FinalCTA';
import Footer from './Footer';
import RegistrationModal from './RegistrationModal';
import { courseData } from '../mockData';

const LandingPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCTAClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="landing-page relative">
      {/* Global background combining both images */}
      <div className="fixed inset-0 z-0">
        {/* Top half - Purple/blue/pink gradient */}
        <div className="absolute inset-0">
          <img 
            src="https://customer-assets.emergentagent.com/job_mind-language-code/artifacts/ajuo20wh_3048931.png" 
            alt="Background Top" 
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center top' }}
          />
        </div>
        
        {/* Bottom half - Teal/blue gradient with blend */}
        <div className="absolute inset-0" style={{ 
          background: `linear-gradient(to bottom, transparent 0%, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%, transparent 100%)`,
        }}>
          <img 
            src="https://customer-assets.emergentagent.com/job_mind-language-code/artifacts/5yj88rnz_tp238-background-03.png" 
            alt="Background Bottom" 
            className="w-full h-full object-cover opacity-60"
            style={{ 
              objectPosition: 'center bottom',
              mixBlendMode: 'normal'
            }}
          />
        </div>
      </div>

      {/* Content with relative z-index */}
      <div className="relative z-10">
        <Hero data={courseData.hero} onCTAClick={handleCTAClick} />
        <ProblemSection 
          problems={courseData.problems} 
          statement={courseData.problemStatement} 
        />
        <LearningSection topics={courseData.learningTopics} />
        <ApplicationsSection applications={courseData.applications} />
        <CourseStructure structure={courseData.courseStructure} />
        <InstructorSection instructor={courseData.instructor} />
        <TargetAudience audience={courseData.targetAudience} />
        <Testimonials testimonials={courseData.testimonials} />
        <FAQ faq={courseData.faq} />
        <PricingSection pricing={courseData.pricing} onCTAClick={handleCTAClick} />
        <GallerySection gallery={courseData.gallery} />
        <FinalCTA data={courseData.finalCTA} onCTAClick={handleCTAClick} />
        <Footer />
      </div>
      
      <RegistrationModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        formFields={courseData.registrationForm.fields}
        gdprSettings={courseData.registrationForm.gdpr}
      />
    </div>
  );
};

export default LandingPage;
