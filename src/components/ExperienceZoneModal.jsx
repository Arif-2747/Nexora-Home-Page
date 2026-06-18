import React, { useEffect } from 'react';

const PROJECTS = [
  'Interactive Voice-Assisted AI Avatar for Visitor Engagement',
  'Real-Time Facial Recognition for Attendance Management',
  'AI-Powered Customer Sentiment Analysis Kiosk',
  'Cloud-Accelerated Retail Inventory Detection on Edge Devices',
  'Voice Based Attendance Management System'
];

const ExperienceZoneModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8">
      {/* Blurred overlay */}
      <div 
        className="absolute inset-0 bg-bg/60 backdrop-blur-md modal-overlay-enter" 
        onClick={onClose}
      />
      
      {/* Modal content */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white/50 backdrop-blur-md border border-white/60 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] flex flex-col modal-card-enter">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-white/40 backdrop-blur-md border-b border-gray-200/50">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-text-dark bg-white/50 hover:bg-white/80 border border-gray-200/50 rounded-lg transition-colors shadow-sm hover:shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back
          </button>
          <h2 className="font-rajdhani text-2xl font-bold text-text-dark tracking-wider uppercase">
            Projects in <span className="text-cyan-nexora">Experience Zone</span>
          </h2>
          <div className="w-[88px]"></div> {/* spacer for centering */}
        </div>

        {/* Content List */}
        <div className="p-8 modal-content-enter">
          <div className="space-y-6">
            {PROJECTS.map((project, index) => (
              <div key={index} className="flex items-center gap-4 group">
                {/* Properly aligned dot */}
                <span className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)] group-hover:shadow-[0_0_12px_rgba(16,185,129,0.6)] transition-shadow duration-300" />
                <h3 className="font-rajdhani text-[clamp(20px,2vw,24px)] font-bold text-text-dark group-hover:text-emerald-600 transition-colors duration-300 leading-tight">
                  {project}
                </h3>
              </div>
            ))}
          </div>

          {/* Privacy Note */}
          <div className="mt-10 p-5 bg-white/40 rounded-xl border border-emerald-400/20 shadow-sm">
            <p className="font-barlow text-[18px] leading-relaxed text-text-mid">
              <span className="font-bold text-text-dark">NOTE:</span> All captured images are stored locally — not in the cloud — with your consent, and deleted whenever you ask; this is a learning project, not a data collection one.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceZoneModal;
