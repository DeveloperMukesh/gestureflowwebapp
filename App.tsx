
import React, { useState, useRef, useCallback } from 'react';
import { CameraFeed, CameraFeedHandle } from './components/CameraFeed';
import { GestureIndicator } from './components/GestureIndicator';
import { InstructionsPanel } from './components/InstructionsPanel';
import { recognizeGesture } from './services/geminiService';
import { Gesture } from './types';

const App: React.FC = () => {
  const [isRecognizing, setIsRecognizing] = useState<boolean>(false);
  const [currentGesture, setCurrentGesture] = useState<Gesture>(Gesture.NONE);
  const [status, setStatus] = useState<string>('Ready');
  const [error, setError] = useState<string | null>(null);

  const cameraFeedRef = useRef<CameraFeedHandle>(null);
  const recognitionIntervalRef = useRef<number | null>(null);
  const isProcessingRef = useRef<boolean>(false);

  const processFrame = useCallback(async () => {
    if (isProcessingRef.current || !cameraFeedRef.current) return;

    isProcessingRef.current = true;
    setStatus('Capturing frame...');
    const frameData = cameraFeedRef.current.captureFrame();

    if (frameData) {
      try {
        setStatus('Recognizing gesture...');
        const recognized = await recognizeGesture(frameData);
        setCurrentGesture(recognized);
        setStatus(`Gesture: ${recognized}`);
        setError(null);
      } catch (err) {
        console.error("Recognition Error:", err);
        setError('Failed to recognize gesture. Please try again.');
        setStatus('Error');
        setCurrentGesture(Gesture.NONE);
      }
    } else {
        setStatus('Failed to capture frame.');
    }
    isProcessingRef.current = false;
  }, []);

  const handleToggleRecognition = () => {
    if (isRecognizing) {
      if (recognitionIntervalRef.current) {
        clearInterval(recognitionIntervalRef.current);
      }
      setIsRecognizing(false);
      setStatus('Paused');
      setCurrentGesture(Gesture.NONE);
    } else {
      setIsRecognizing(true);
      setError(null);
      setStatus('Starting...');
      recognitionIntervalRef.current = window.setInterval(processFrame, 1500);
    }
  };
  
  const PowerIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M4.5 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h15a3 3 0 003-3V6.75a3 3 0 00-3-3h-15zm4.125 3a.75.75 0 000 1.5h6.75a.75.75 0 000-1.5h-6.75zm-3.375 3.75a.75.75 0 01.75-.75h9.75a.75.75 0 010 1.5h-9.75a.75.75 0 01-.75-.75zM8.25 15a.75.75 0 01.75-.75h.75a.75.75 0 010 1.5h-.75a.75.75 0 01-.75-.75zm2.25.75a.75.75 0 000-1.5h3a.75.75 0 000 1.5h-3z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-7xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            GestureFlow
          </h1>
          <p className="text-gray-400 mt-2">Real-time hand gesture recognition to simulate desktop control.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gray-800 p-2 md:p-4 rounded-xl shadow-2xl border border-gray-700">
            <CameraFeed ref={cameraFeedRef} />
            <div className="mt-4 p-4 bg-gray-900 rounded-lg text-center">
                <p className="text-lg font-medium text-indigo-400">Status: <span className="text-white">{status}</span></p>
                {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700 flex flex-col items-center justify-center">
                <GestureIndicator gesture={currentGesture} />
            </div>

            <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
                <InstructionsPanel />
            </div>
          </div>
        </main>

        <footer className="w-full text-center mt-8">
           <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700 max-w-3xl mx-auto">
            <p className="text-sm text-yellow-400/80">
              <span className="font-bold">Disclaimer:</span> This application simulates desktop control by recognizing gestures. It does not have permission to actually control your operating system.
            </p>
          </div>
          <button
            onClick={handleToggleRecognition}
            className={`mt-6 w-full max-w-sm mx-auto flex items-center justify-center gap-3 px-8 py-4 text-xl font-bold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg ${
              isRecognizing
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            <PowerIcon className="w-8 h-8"/>
            {isRecognizing ? 'Stop Recognition' : 'Start Recognition'}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default App;
