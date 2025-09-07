import React from 'react';
import { Search, FileText, Brain, CheckCircle } from 'lucide-react';
import { ResearchPhase } from '../types/research';

interface ProgressTrackerProps {
  currentPhase: ResearchPhase;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentPhase }) => {
  const phases = [
    {
      id: 'searching',
      label: 'Web Search',
      description: 'Searching credible sources',
      icon: Search
    },
    {
      id: 'extracting',
      label: 'Content Extraction',
      description: 'Extracting relevant information',
      icon: FileText
    },
    {
      id: 'summarizing',
      label: 'AI Analysis',
      description: 'Generating summary and insights',
      icon: Brain
    },
    {
      id: 'completed',
      label: 'Complete',
      description: 'Research summary ready',
      icon: CheckCircle
    }
  ];

  const getCurrentPhaseIndex = () => {
    const index = phases.findIndex(phase => phase.id === currentPhase);
    return index === -1 ? 0 : index;
  };

  const currentIndex = getCurrentPhaseIndex();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-6">Research Progress</h3>
      
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-6 right-6 h-0.5 bg-slate-200">
          <div 
            className="h-full bg-blue-600 transition-all duration-1000 ease-out"
            style={{ width: `${(currentIndex / (phases.length - 1)) * 100}%` }}
          />
        </div>

        {/* Phase Steps */}
        <div className="flex justify-between relative z-10">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            const isActive = index === currentIndex;
            const isCompleted = index < currentIndex;
            const isUpcoming = index > currentIndex;

            return (
              <div key={phase.id} className="flex flex-col items-center">
                {/* Icon Circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? 'bg-blue-600 text-white animate-pulse'
                      : isCompleted
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-200 text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Labels */}
                <div className="text-center mt-3 max-w-[120px]">
                  <p
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-blue-600'
                        : isCompleted
                        ? 'text-green-600'
                        : 'text-slate-500'
                    }`}
                  >
                    {phase.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {phase.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Phase Status */}
      {currentPhase !== 'completed' && currentPhase !== 'error' && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            <div>
              <p className="text-sm font-medium text-blue-900">
                {phases.find(p => p.id === currentPhase)?.label} in progress...
              </p>
              <p className="text-xs text-blue-700">
                {phases.find(p => p.id === currentPhase)?.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;