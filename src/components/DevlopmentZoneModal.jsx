import React, { useEffect } from 'react';

const HARDWARE = [
  { name: 'NVIDIA Jetson Orin NX', desc: 'Developer Kit • 1024 CUDA Cores • GPU', color: 'bg-teal-400' },
  { name: 'NVIDIA Jetson Orin Nano', desc: 'Developer Kit • Edge AI Module • GPU', color: 'bg-emerald-400' },
  { name: 'Raspberry Pi v5', desc: 'Single-Board Computer • IoT & Vision Projects', color: 'bg-blue-500' },
  { name: 'Intel Core U9 Workstation', desc: '64 GB DDR5 • RTX A4500 20 GB • 1 TB SSD', color: 'bg-amber-500' },
  { name: 'HikVision ColorVu Camera', desc: 'IR Bullet Camera • RTSP/H.265 • PoE', color: 'bg-teal-500' },
  { name: 'Logitech USB Cameras', desc: 'HD Webcams • Vision Prototyping', color: 'bg-slate-300' },
  { name: 'Samsung 55" Signage Display', desc: 'Digital Signage • 4K • Public Demos', color: 'bg-blue-600' },
  { name: 'BenQ 86" Smart Boards', desc: 'Interactive 4K Display • AI Visualisation', color: 'bg-purple-500' },
  { name: 'Kiosk + Samsung Tablets', desc: 'Interactive Kiosk Stations • Public AI Access', color: 'bg-orange-400' },
];

const CLOUD = [
  { name: 'ChatGPT Business', desc: 'OpenAI GPT-4 • Conversational AI & Automation', color: 'bg-teal-400' },
  { name: 'Claude Pro', desc: 'Anthropic Claude • Research & Code Generation', color: 'bg-purple-500' },
  { name: 'AWS Cloud', desc: 'Amazon Web Services • Compute, Storage, ML APIs', color: 'bg-amber-500' },
  { name: 'HeyGen Creator', desc: 'AI Video Generation • Avatar & Presentation Tools', color: 'bg-blue-500' },
  { name: 'Live Avatar', desc: 'Real-Time AI Avatar • Interactive Presentations', color: 'bg-teal-500' },
];

const FRAMEWORKS = [
  { name: 'TensorFlow', color: 'bg-orange-400' },
  { name: 'PyTorch', color: 'bg-blue-500' },
  { name: 'OpenCV', color: 'bg-teal-400' },
  { name: 'dlib', color: 'bg-purple-500' },
  { name: 'Scikit-learn', color: 'bg-emerald-400' },
  { name: 'Keras', color: 'bg-amber-500' },
  { name: 'face_recognition', color: 'bg-blue-600' },
  { name: 'NVIDIA TensorRT', color: 'bg-emerald-500' },
  { name: 'Hugging Face', color: 'bg-amber-400' },
  { name: 'LangChain', color: 'bg-purple-400' },
  { name: 'NumPy / Pandas', color: 'bg-blue-400' },
  { name: 'Matplotlib', color: 'bg-teal-500' },
  { name: 'Jupyter Lab', color: 'bg-orange-500' },
  { name: 'FastAPI', color: 'bg-purple-600' },
  { name: 'Docker', color: 'bg-blue-500' },
  { name: 'CUDA Toolkit', color: 'bg-teal-400' },
  { name: 'MediaPipe', color: 'bg-amber-400' },
  { name: 'YOLO v8', color: 'bg-purple-500' },
];

const DevOpsModal = ({ isOpen, onClose }) => {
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
        className="absolute inset-0 bg-bg/70 backdrop-blur-md modal-overlay-enter" 
        onClick={onClose}
      />
      
      {/* Modal content */}
      <div className="relative z-10 w-full max-w-7xl max-h-[90vh] overflow-y-auto bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] flex flex-col modal-card-enter">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-white/60 backdrop-blur-md border-b border-gray-200/50">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-text-dark bg-white/50 hover:bg-white/80 border border-gray-200/50 rounded-lg transition-colors shadow-sm hover:shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back
          </button>
          <h2 className="font-rajdhani text-2xl font-bold text-text-dark tracking-wider">DEVELOPMENT <span className="text-cyan-nexora">ZONE</span> RESOURCES</h2>
          <div className="w-[88px]"></div> {/* spacer for centering */}
        </div>

        {/* Content Grid */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 modal-content-enter">
          
          {/* Column 1: Hardware */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[2px] text-teal-600 mb-6 font-bold">Hardware Resources</h3>
            <div className="space-y-2">
              {HARDWARE.map((item, i) => (
                <div key={i} className="flex relative bg-white/60 rounded border border-gray-200/50 overflow-hidden group hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className={`w-1.5 ${item.color} flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity`} />
                  <div className="p-3 pl-4">
                    <div className="font-rajdhani font-bold text-text-dark text-base">{item.name}</div>
                    <div className="font-barlow text-xs text-text-mid mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Cloud & AI */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[2px] text-blue-600 mb-6 font-bold">Cloud & AI Services</h3>
            <div className="space-y-2">
              {CLOUD.map((item, i) => (
                <div key={i} className="flex relative bg-white/60 rounded border border-gray-200/50 overflow-hidden group hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className={`w-1.5 ${item.color} flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity`} />
                  <div className="p-4 pl-4">
                    <div className="font-rajdhani font-bold text-text-dark text-base">{item.name}</div>
                    <div className="font-barlow text-xs text-text-mid mt-1">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Frameworks */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[2px] text-purple-600 mb-6 font-bold">AI Frameworks & Tools</h3>
            <div className="grid grid-cols-2 gap-2">
              {FRAMEWORKS.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/60 rounded border border-gray-200/50 p-3 group hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className={`w-2 h-2 rounded-full ${item.color} flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity`} />
                  <div className="font-rajdhani font-bold text-text-dark text-sm truncate">{item.name}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DevOpsModal;
