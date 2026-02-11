import React from 'react';
import Topbar from '../components/Topbar';
import Navbar from '../components/Navbar';

const MainLayouts = ({ children }) => {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 w-full z-50">
        <Topbar />
        <Navbar />
      </header>
      
      {/* Padding top deya hoyeche jate content header-er niche na jay */}
      <main className="pt-28"> 
        {children}
      </main>
    </div>
  );
};

export default MainLayouts;