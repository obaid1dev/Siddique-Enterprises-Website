/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SurfaceCategory, SurfaceItem } from './data/surfaces';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MaterialCatalog } from './components/MaterialCatalog';
import { SpecDrawer } from './components/SpecDrawer';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { AboutSection } from './components/AboutSection';
import { ShowroomFooter } from './components/ShowroomFooter';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SurfaceCategory>('All Services');
  const [inspectedItem, setInspectedItem] = useState<SurfaceItem | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const handleInspect = (item: SurfaceItem) => setInspectedItem(item);
  const handleInquire = (serviceName: string) => {
    setPrefilledService(serviceName);
    setInspectedItem(null);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F1] text-[#14181C] flex flex-col overflow-x-clip">
        <Header />
        <main className="flex-1">
          <Hero />
          <MaterialCatalog
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onInspectItem={handleInspect}
          />
          <ProjectsShowcase />
          <AboutSection />
        </main>
        <ShowroomFooter prefilledService={prefilledService} />
        <SpecDrawer
          item={inspectedItem}
          onClose={() => setInspectedItem(null)}
          onInquire={handleInquire}
        />
      </div>
    </MotionConfig>
  );
}
