
import React from 'react';

const gestures = [
  { name: 'Scroll Up', description: 'Open hand, fingers up' },
  { name: 'Scroll Down', description: 'Open hand, fingers down' },
  { name: 'Click', description: 'Single pointing finger' },
  { name: 'Stop / Pause', description: 'Open palm facing camera' },
  { name: 'Play', description: 'Victory sign' },
  { name: 'Confirm / Like', description: 'Thumbs up' },
];

export const InstructionsPanel: React.FC = () => {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-4 text-center text-indigo-300">Supported Gestures</h3>
      <ul className="space-y-3">
        {gestures.map((gesture, index) => (
          <li key={index} className="flex items-center p-3 bg-gray-700/50 rounded-lg">
            <div className="flex-shrink-0 w-8 h-8 bg-indigo-500/50 text-indigo-200 rounded-full flex items-center justify-center font-bold text-sm">
              {index + 1}
            </div>
            <div className="ml-4">
              <p className="font-semibold text-gray-100">{gesture.name}</p>
              <p className="text-sm text-gray-400">{gesture.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
