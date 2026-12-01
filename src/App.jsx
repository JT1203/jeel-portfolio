import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { CommandBar } from './components/CommandBar';
import { Portfolio } from './pages/Portfolio';

const ProjectCaseStudy = lazy(() =>
  import('./pages/ProjectCaseStudy').then((m) => ({ default: m.ProjectCaseStudy }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#9CA4AD] sm:px-6 lg:px-10">
      Loading view...
    </div>
  );
}

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen bg-[#090B0F] text-[#F5F6F0]">
          <Navbar onOpenCommand={() => setCommandOpen(true)} />
          <CommandBar open={commandOpen} onOpenChange={setCommandOpen} />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Portfolio />} />
              <Route path="/work/:slug" element={<ProjectCaseStudy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
