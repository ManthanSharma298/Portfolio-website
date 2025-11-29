import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-dark border-t border-slate-200 dark:border-slate-800 py-8 text-center text-slate-500 dark:text-slate-500 text-sm transition-colors duration-300">
      <p>© {new Date().getFullYear()} Manthan Sharma. All rights reserved.</p>
      <p className="mt-2">Built with React, Tailwind, and Gemini AI.</p>
    </footer>
  );
};

export default Footer;