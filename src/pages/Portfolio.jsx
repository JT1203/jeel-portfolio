import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../sections/Hero';
import { Work } from '../sections/Work';
import { Expertise } from '../sections/Expertise';
import { Journey } from '../sections/Journey';
import { About } from '../sections/About';
import { Contact } from '../sections/Contact';

export function Portfolio() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Jeel Talsaniya — Junior Software Developer · Full-Stack, AI Automation & Data';
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [location.hash]);

  return (
    <main id="main-content">
      <Hero />
      <Work />
      <Expertise />
      <Journey />
      <About />
      <Contact />
    </main>
  );
}
