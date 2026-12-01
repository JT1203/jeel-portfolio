import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Portfolio } from './pages/Portfolio';
import { ProjectCaseStudy } from './pages/ProjectCaseStudy';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen bg-[#090B0F] text-[#F5F6F0]">
          <Navbar />
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/work/:slug" element={<ProjectCaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
