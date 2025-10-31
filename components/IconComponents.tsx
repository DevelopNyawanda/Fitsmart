import React from 'react';

export const IconDashboard = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

export const IconWorkout = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

export const IconNutrition = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 4v4m-2-2h4M17 3l-1.5 1.5M5.25 5.25L3.75 3.75M17 17l-1.5-1.5M5.25 18.75L3.75 20.25M12 5V2m-2 3h4m-2 15v3m-2-3h4" />
  </svg>
);

export const IconChat = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

export const IconFlame = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 22C12 22 4 17 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 17 12 22 12 22Z" opacity="0.4" />
        <path d="M12 17.5C14.49 17.5 16.5 15.49 16.5 13C16.5 10.51 14.49 8.5 12 8.5C9.51 8.5 7.5 10.51 7.5 13C7.5 15.49 9.51 17.5 12 17.5Z" />
    </svg>
);

export const IconDumbbell = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 6.5C22 5.67 21.33 5 20.5 5H18V3.5C18 2.67 17.33 2 16.5 2C15.67 2 15 2.67 15 3.5V5H9V3.5C9 2.67 8.33 2 7.5 2C6.67 2 6 2.67 6 3.5V5H3.5C2.67 5 2 5.67 2 6.5C2 7.33 2.67 8 3.5 8H6V16H3.5C2.67 16 2 16.67 2 17.5C2 18.33 2.67 19 3.5 19H6V20.5C6 21.33 6.67 22 7.5 22C8.33 22 9 21.33 9 20.5V19H15V20.5C15 21.33 15.67 22 16.5 22C17.33 22 18 21.33 18 20.5V19H20.5C21.33 19 22 18.33 22 17.5C22 16.67 21.33 16 20.5 16H18V8H20.5C21.33 8 22 7.33 22 6.5Z" />
    </svg>
);

export const IconWater = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 10.13 4.67 8.41 5.76 7.06L16.94 18.24C15.59 19.33 13.87 20 12 20ZM18.24 16.94L7.06 5.76C8.41 4.67 10.13 4 12 4C16.42 4 20 7.58 20 12C20 13.87 19.33 15.59 18.24 16.94Z" opacity="0.4" />
        <path d="M12 20C7.58 20 4 16.42 4 12C4 10.13 4.67 8.41 5.76 7.06L16.94 18.24C15.59 19.33 13.87 20 12 20Z" />
    </svg>
);

export const IconBed = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 10.5V18.5C22 19.6 21.1 20.5 20 20.5H4C2.9 20.5 2 19.6 2 18.5V10.5C2 7.5 4.5 5 7.5 5H16.5C19.5 5 22 7.5 22 10.5Z" opacity="0.4" />
        <path d="M16 12C16 10.9 16.9 10 18 10C19.1 10 20 10.9 20 12C20 13.1 19.1 14 18 14C16.9 14 16 13.1 16 12Z" />
        <path d="M6 12C6 10.9 6.9 10 8 10C9.1 10 10 10.9 10 12C10 13.1 9.1 14 8 14C6.9 14 6 13.1 6 12Z" />
    </svg>
);

export const IconCamera = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const IconCalendar = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const IconPlus = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
);

export const IconReset = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" />
    </svg>
);