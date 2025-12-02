
import React from 'react';
import { Gesture } from '../types';

interface GestureIndicatorProps {
  gesture: Gesture;
}

const GestureIcon: React.FC<{ gesture: Gesture }> = ({ gesture }) => {
  const baseClasses = "w-24 h-24 text-indigo-400 transition-all duration-300";

  switch (gesture) {
    case Gesture.SCROLL_UP:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={baseClasses}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l6-6m0 0l6 6m-6-6v12a6 6 0 01-12 0v-3" />
      </svg>;
    case Gesture.SCROLL_DOWN:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={baseClasses}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-6 6m0 0l-6-6m6 6V9a6 6 0 0112 0v3" />
      </svg>;
    case Gesture.CLICK:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={baseClasses}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.588 8.263a8.217 8.217 0 01-4.241 2.625 8.233 8.233 0 01-4.241-2.625A8.217 8.217 0 014.5 10.5a7.5 7.5 0 013.364-6.257z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 10.5a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>;
    case Gesture.OPEN_PALM:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={baseClasses}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 15l3-3m0 0l-3-3m3 3h-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>;
    case Gesture.THUMBS_UP:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={baseClasses}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M6.633 10.5l-1.884-1.884a.75.75 0 00-1.06 1.061l1.884 1.883z" />
      </svg>;
    case Gesture.VICTORY:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={baseClasses}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm.375 0h.008v.015h-.008V9.75z" />
      </svg>;
    default:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`${baseClasses} text-gray-600`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.563C9.252 15 9 14.748 9 14.437V9.563z" />
      </svg>;
  }
};

export const GestureIndicator: React.FC<GestureIndicatorProps> = ({ gesture }) => {
  const gestureText = gesture.replace(/_/g, ' ') || 'NONE';
  
  return (
    <div className="text-center w-full flex flex-col items-center justify-center h-full">
      <div className="mb-4">
        <GestureIcon gesture={gesture} />
      </div>
      <p className="text-xl md:text-2xl font-semibold capitalize transition-colors duration-300">
        {gestureText}
      </p>
      <p className="text-sm text-gray-400 mt-1">Recognized Action</p>
    </div>
  );
};
